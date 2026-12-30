'use server';

import crypto from 'node:crypto';
import { getDb } from '@/server/db';
import { consultations } from '@/db/schema';
import {
  consultationSchema,
  type ConsultationInput,
} from '@/lib/validators/consultation.schema';

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function submitConsultation(
  input: ConsultationInput
): Promise<ActionResult<{ id: string }>> {
  const parsed = consultationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Data konsultasi tidak valid.',
    };
  }

  try {
    const db = getDb();
    const id = crypto.randomUUID();

    await db.insert(consultations).values({
      id,
      name: parsed.data.name,
      email: parsed.data.email || '-',
      phone: parsed.data.phone || '-',
      businessName: parsed.data.businessName || null,
      serviceInterest: parsed.data.serviceInterest,
      message: parsed.data.message || null,
      status: 'new',
    });

    return { ok: true, data: { id } };
  } catch (error) {
    console.error('[submitConsultation]', error);
    return {
      ok: false,
      error: 'Gagal menyimpan permintaan konsultasi. Silakan coba lagi.',
    };
  }
}
