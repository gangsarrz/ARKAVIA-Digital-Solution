import 'server-only';

import { createClient } from '@supabase/supabase-js';
import { getClientEnv, getServerEnv } from '@/lib/env';

export function getSupabaseAdmin() {
  const { NEXT_PUBLIC_SUPABASE_URL } = getClientEnv();
  const { SUPABASE_SERVICE_ROLE_KEY } = getServerEnv();

  if (!NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Supabase Storage env belum lengkap di .env.local');
  }

  return createClient(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function uploadFileToStorage(params: {
  path: string;
  body: ArrayBuffer | Uint8Array | Buffer;
  contentType: string;
  bucket?: string;
}) {
  const { SUPABASE_STORAGE_BUCKET } = getServerEnv();
  const bucket = params.bucket ?? SUPABASE_STORAGE_BUCKET;
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(params.path, params.body, {
      contentType: params.contentType,
      upsert: false,
    });

  if (error) {
    throw new Error(`Upload Supabase gagal: ${error.message}`);
  }

  return data;
}

export async function createSignedDownloadUrl(
  path: string,
  expiresInSeconds = 3600,
  bucket?: string
) {
  const { SUPABASE_STORAGE_BUCKET } = getServerEnv();
  const targetBucket = bucket ?? SUPABASE_STORAGE_BUCKET;
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase.storage
    .from(targetBucket)
    .createSignedUrl(path, expiresInSeconds);

  if (error) {
    throw new Error(`Gagal membuat link unduh: ${error.message}`);
  }

  return data.signedUrl;
}
