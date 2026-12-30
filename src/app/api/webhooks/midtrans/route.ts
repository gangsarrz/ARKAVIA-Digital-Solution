import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import { orders, paymentLogs } from '@/db/schema';
import { verifyMidtransSignature } from '@/server/payment/midtrans';

interface MidtransNotification {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  fraud_status?: string;
}

function mapMidtransStatus(
  transactionStatus?: string,
  fraudStatus?: string
): 'paid' | 'pending_payment' | 'expired' | 'cancelled' | null {
  switch (transactionStatus) {
    case 'settlement':
      return 'paid';
    case 'capture':
      return fraudStatus === 'accept' ? 'paid' : 'pending_payment';
    case 'pending':
      return 'pending_payment';
    case 'expire':
      return 'expired';
    case 'cancel':
    case 'deny':
      return 'cancelled';
    default:
      return null;
  }
}

export async function POST(request: Request) {
  let body: MidtransNotification;
  try {
    body = (await request.json()) as MidtransNotification;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const { order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status } =
    body;

  if (!order_id || !status_code || !gross_amount || !signature_key) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  try {
    const isValid = verifyMidtransSignature({
      orderId: order_id,
      statusCode: status_code,
      grossAmount: gross_amount,
      signatureKey: signature_key,
    });

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const db = getDb();
    const [existingOrder] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, order_id))
      .limit(1);

    await db.insert(paymentLogs).values({
      id: crypto.randomUUID(),
      orderId: existingOrder?.id ?? null,
      provider: 'midtrans',
      eventType: 'webhook_notification',
      transactionStatus: transaction_status ?? null,
      payload: body,
    });

    const nextStatus = mapMidtransStatus(transaction_status, fraud_status);
    if (existingOrder && nextStatus) {
      await db
        .update(orders)
        .set({
          status: nextStatus,
          paidAt: nextStatus === 'paid' ? new Date() : existingOrder.paidAt,
          updatedAt: new Date(),
        })
        .where(eq(orders.id, existingOrder.id));
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[midtrans webhook]', error);
    return NextResponse.json({ error: 'Webhook processing error' }, { status: 500 });
  }
}
