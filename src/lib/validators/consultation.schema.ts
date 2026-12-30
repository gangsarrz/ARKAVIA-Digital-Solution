import { z } from 'zod';

export const consultationSchema = z
  .object({
    name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(120),
    email: z.string().trim().max(160).optional().or(z.literal('')),
    phone: z.string().trim().max(24).optional().or(z.literal('')),
    businessName: z.string().trim().max(120).optional().or(z.literal('')),
    serviceInterest: z.string().trim().min(2, 'Pilih layanan yang diminati').max(120),
    message: z.string().trim().max(1000).optional().or(z.literal('')),
  })
  .refine(
    (data) => Boolean((data.email && data.email.length > 0) || (data.phone && data.phone.length >= 8)),
    {
      message: 'Isi minimal email aktif atau nomor WhatsApp yang valid.',
      path: ['email'],
    }
  );

export type ConsultationInput = z.infer<typeof consultationSchema>;
