import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { desc } from 'drizzle-orm';
import { getAuth } from '@/server/auth';
import { getDb } from '@/server/db';
import { orders, consultations } from '@/db/schema';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/login');
  }

  const userRole = (session.user as { role?: string }).role ?? 'client';
  if (userRole !== 'admin') {
    return (
      <section className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8">
          <h1 className="font-display text-2xl font-bold">Akses Terbatas</h1>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Halo {session.user.name}, akun Anda saat ini memiliki role{' '}
            <span className="font-mono-code font-semibold">{userRole}</span>.
            Halaman ini hanya dapat diakses oleh <span className="font-mono-code">admin</span>.
          </p>
        </div>
      </section>
    );
  }

  const db = getDb();
  const [recentOrders, recentConsultations] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(20),
    db.select().from(consultations).orderBy(desc(consultations.createdAt)).limit(20),
  ]);

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 space-y-10">
      <div>
        <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Data langsung dari Supabase PostgreSQL (Drizzle ORM).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
            Total Order (20 Terbaru)
          </p>
          <p className="mt-2 font-display text-3xl font-bold">{recentOrders.length}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
            Permintaan Konsultasi (20 Terbaru)
          </p>
          <p className="mt-2 font-display text-3xl font-bold">
            {recentConsultations.length}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 overflow-x-auto">
        <h2 className="font-display text-lg font-semibold mb-4">Order Terbaru</h2>
        {recentOrders.length === 0 ? (
          <p className="text-sm text-[var(--muted-foreground)]">Belum ada order masuk.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted-foreground)]">
              <tr>
                <th className="py-2 pr-4">Kode</th>
                <th className="py-2 pr-4">Klien</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[var(--border)]/60">
                  <td className="py-3 pr-4 font-mono-code font-medium">{order.orderCode}</td>
                  <td className="py-3 pr-4">{order.customerName}</td>
                  <td className="py-3 pr-4 font-mono-code text-xs">{order.status}</td>
                  <td className="py-3 text-right font-mono-code">
                    Rp{order.totalAmount.toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 overflow-x-auto">
        <h2 className="font-display text-lg font-semibold mb-4">Konsultasi Terbaru</h2>
        {recentConsultations.length === 0 ? (
          <p className="text-sm text-[var(--muted-foreground)]">
            Belum ada permintaan konsultasi.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border)] text-xs uppercase text-[var(--muted-foreground)]">
              <tr>
                <th className="py-2 pr-4">Nama</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Layanan</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentConsultations.map((item) => (
                <tr key={item.id} className="border-b border-[var(--border)]/60">
                  <td className="py-3 pr-4">{item.name}</td>
                  <td className="py-3 pr-4">{item.email}</td>
                  <td className="py-3 pr-4">{item.serviceInterest}</td>
                  <td className="py-3 font-mono-code text-xs">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
