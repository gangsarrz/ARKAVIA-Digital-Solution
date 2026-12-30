import { z } from 'zod';

export const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(120),
  email: z.string().trim().email('Format email tidak valid').max(160),
  phone: z
    .string()
    .trim()
    .min(8, 'Nomor WhatsApp minimal 8 digit')
    .max(20, 'Nomor WhatsApp terlalu panjang'),
  businessName: z.string().trim().max(120).optional().or(z.literal('')),
  serviceInterest: z.string().trim().min(2, 'Pilih layanan yang diminati').max(120),
  message: z.string().trim().max(1000).optional().or(z.literal('')),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
