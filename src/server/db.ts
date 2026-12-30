import 'server-only';

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '@/db/schema';

const globalForDb = globalThis as unknown as {
  postgresClient?: ReturnType<typeof postgres>;
};

function createPostgresClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL belum dikonfigurasi di .env.local');
  }

  // `prepare: false` wajib untuk Supabase Transaction Pooler (port 6543 / pgBouncer).
  return postgres(connectionString, { prepare: false });
}

export function getDb() {
  const client = globalForDb.postgresClient ?? createPostgresClient();
  if (process.env.NODE_ENV !== 'production') {
    globalForDb.postgresClient = client;
  }
  return drizzle(client, { schema });
}
