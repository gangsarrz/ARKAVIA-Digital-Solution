import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { uploadFileToStorage } from '@/server/storage/supabase';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
]);

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

export async function POST(request: Request) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      {
        error:
          'Supabase Storage belum dikonfigurasi. Isi SUPABASE_SERVICE_ROLE_KEY di .env.local.',
      },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Format form-data tidak valid.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'File tidak ditemukan.' }, { status: 400 });
  }

  if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
    return NextResponse.json(
      { error: 'Ukuran file maksimal 5 MB.' },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Tipe file tidak didukung. Gunakan PNG, JPG, WEBP, SVG, atau PDF.' },
      { status: 400 }
    );
  }

  try {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const safeName = sanitizeFilename(file.name || 'asset');
    const storagePath = `briefs/${ym}/${crypto.randomUUID()}-${safeName}`;
    const arrayBuffer = await file.arrayBuffer();

    await uploadFileToStorage({
      path: storagePath,
      body: Buffer.from(arrayBuffer),
      contentType: file.type,
    });

    return NextResponse.json({
      ok: true,
      path: storagePath,
      name: file.name,
      size: file.size,
      type: file.type,
    });
  } catch (error) {
    console.error('[upload]', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Gagal mengunggah file ke Supabase Storage.',
      },
      { status: 500 }
    );
  }
}
