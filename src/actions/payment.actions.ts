'use server';

import { eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import { orders, orderItems } from '@/db/schema';
import { createMidtransSnapTransaction } from '@/server/payment/midtrans';
import { getClientEnv, getServerEnv } from '@/lib/env';

export type PaymentActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; code?: 'NOT_CONFIGURED' | 'NOT_FOUND' | 'GATEWAY_ERROR' };

export async function isMidtransConfigured(): Promise<boolean> {
  const { MIDTRANS_SERVER_KEY } = getServerEnv();
  const { NEXT_PUBLIC_MIDTRANS_CLIENT_KEY } = getClientEnv();
  return Boolean(MIDTRANS_SERVER_KEY && NEXT_PUBLIC_MIDTRANS_CLIENT_KEY);
}

export async function initiateMidtransPayment(params: {
  orderCode: string;
  chargeAmount?: number;
  label?: string;
}): Promise<PaymentActionResult<{ token: string; redirectUrl: string }>> {
  const configured = await isMidtransConfigured();
  if (!configured) {
    return {
      ok: false,
      code: 'NOT_CONFIGURED',
      error:
        'Midtrans Sandbox belum dikonfigurasi. Isi MIDTRANS_SERVER_KEY dan NEXT_PUBLIC_MIDTRANS_CLIENT_KEY di .env.local.',
    };
  }

  try {
    const db = getDb();
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, params.orderCode))
      .limit(1);

    if (!order) {
      return {
        ok: false,
        code: 'NOT_FOUND',
        error: 'Pesanan tidak ditemukan di database.',
      };
    }

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, order.id));

    const grossAmount = Math.round(
      params.chargeAmount && params.chargeAmount > 0
        ? Math.min(params.chargeAmount, order.totalAmount)
        : order.totalAmount
    );

    const itemsTotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const useDetailedItems =
      items.length > 0 && itemsTotal === grossAmount && order.discountAmount === 0;

    // Midtrans menolak request jika sum(item_details) != gross_amount.
    // Untuk DP 50% atau order berdiskon, kirim satu baris tagihan yang nilainya persis grossAmount.
    const itemDetails = useDetailedItems
      ? items.map((item) => ({
          id: item.sku.slice(0, 50),
          name: item.title.slice(0, 50),
          price: item.unitPrice,
          quantity: item.quantity,
        }))
      : [
          {
            id: order.orderCode.slice(0, 50),
            name: (params.label || `Order ${order.orderCode}`).slice(0, 50),
            price: grossAmount,
            quantity: 1,
          },
        ];

    const snap = await createMidtransSnapTransaction({
      orderId: order.orderCode,
      grossAmount,
      customerDetails: {
        firstName: order.customerName.slice(0, 50),
        email: order.customerEmail,
        phone: order.customerPhone,
      },
      itemDetails,
    });

    await db
      .update(orders)
      .set({
        midtransToken: snap.token,
        midtransRedirectUrl: snap.redirect_url,
        updatedAt: new Date(),
      })
      .where(eq(orders.id, order.id));

    return {
      ok: true,
      data: {
        token: snap.token,
        redirectUrl: snap.redirect_url,
      },
    };
  } catch (error) {
    console.error('[initiateMidtransPayment]', error);
    return {
      ok: false,
      code: 'GATEWAY_ERROR',
      error:
        error instanceof Error
          ? error.message
          : 'Gagal membuat transaksi Midtrans Snap.',
    };
  }
}
