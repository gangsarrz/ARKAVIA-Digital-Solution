import { NextResponse } from 'next/server';
import { sql } from 'drizzle-orm';
import { getDb } from '@/server/db';

export async function GET() {
  const timestamp = new Date().toISOString();

  try {
    const db = getDb();
    await db.execute(sql`select 1`);

    return NextResponse.json({
      ok: true,
      service: 'arkavia-digital-solution',
      database: 'connected',
      timestamp,
    });
  } catch (error) {
    console.error('[health]', error);
    return NextResponse.json(
      {
        ok: false,
        service: 'arkavia-digital-solution',
        database: 'unavailable',
        timestamp,
      },
      { status: 503 }
    );
  }
}
