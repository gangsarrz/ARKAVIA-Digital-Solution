'use server';

import crypto from 'node:crypto';
import { eq } from 'drizzle-orm';
import { getDb } from '@/server/db';
import { orders, orderItems } from '@/db/schema';
import {
  createOrderSchema,
  trackOrderSchema,
  type CreateOrderInput,
} from '@/lib/validators/order.schema';

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function generateOrderCode(): string {
  const now = new Date();
  const ym = `${now.getFullYear().toString().slice(-2)}${String(
    now.getMonth() + 1
  ).padStart(2, '0')}`;
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `ARK-${ym}-${rand}`;
}

export async function createOrder(
  input: CreateOrderInput
): Promise<ActionResult<{ id: string; orderCode: string; totalAmount: number }>> {
  const parsed = createOrderSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Data pesanan tidak valid.',
    };
  }

  try {
    const db = getDb();
    const orderId = crypto.randomUUID();
    const orderCode = generateOrderCode();

    const subtotalAmount = parsed.data.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const discountAmount = Math.min(parsed.data.discountAmount, subtotalAmount);
    const totalAmount = Math.max(0, subtotalAmount - discountAmount);

    await db.transaction(async (tx) => {
      await tx.insert(orders).values({
        id: orderId,
        orderCode,
        customerName: parsed.data.customerName,
        customerEmail: parsed.data.customerEmail,
        customerPhone: parsed.data.customerPhone,
        companyName: parsed.data.companyName || null,
        status: 'pending_payment',
        subtotalAmount,
        discountAmount,
        totalAmount,
        currency: 'IDR',
        brief: parsed.data.brief ?? null,
      });

      await tx.insert(orderItems).values(
        parsed.data.items.map((item) => ({
          id: crypto.randomUUID(),
          orderId,
          sku: item.sku,
          title: item.title,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          totalPrice: item.unitPrice * item.quantity,
        }))
      );
    });

    return {
      ok: true,
      data: { id: orderId, orderCode, totalAmount },
    };
  } catch (error) {
    console.error('[createOrder]', error);
    return {
      ok: false,
      error: 'Gagal membuat pesanan. Silakan coba lagi.',
    };
  }
}

export async function getOrderByCode(rawCode: string) {
  const parsed = trackOrderSchema.safeParse({ orderCode: rawCode });
  if (!parsed.success) {
    return { ok: false as const, error: 'Kode pesanan tidak valid.' };
  }

  try {
    const db = getDb();
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, parsed.data.orderCode.toUpperCase()))
      .limit(1);

    if (!order) {
      return { ok: false as const, error: 'Pesanan tidak ditemukan.' };
    }

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, order.id));

    return { ok: true as const, data: { order, items } };
  } catch (error) {
    console.error('[getOrderByCode]', error);
    return {
      ok: false as const,
      error: 'Gagal mengambil data pesanan dari server.',
    };
  }
}
