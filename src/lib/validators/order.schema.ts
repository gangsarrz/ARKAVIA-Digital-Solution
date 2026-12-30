import { z } from 'zod';

export const orderItemInputSchema = z.object({
  sku: z.string().trim().min(1).max(60),
  title: z.string().trim().min(1).max(160),
  unitPrice: z.number().int().nonnegative(),
  quantity: z.number().int().positive().max(99),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, 'Nama minimal 2 karakter').max(120),
  customerEmail: z.string().trim().email('Format email tidak valid').max(160),
  customerPhone: z
    .string()
    .trim()
    .min(8, 'Nomor WhatsApp minimal 8 digit')
    .max(20, 'Nomor WhatsApp terlalu panjang'),
  companyName: z.string().trim().max(120).optional().or(z.literal('')),
  items: z.array(orderItemInputSchema).min(1, 'Keranjang tidak boleh kosong'),
  discountAmount: z.number().int().nonnegative().default(0),
  brief: z.record(z.string(), z.unknown()).optional(),
});

export const trackOrderSchema = z.object({
  orderCode: z.string().trim().min(4, 'Kode order tidak valid').max(40),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
