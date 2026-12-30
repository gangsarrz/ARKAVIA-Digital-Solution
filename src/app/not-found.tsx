import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--foreground)] px-6 py-16">
      <div className="max-w-md w-full text-center space-y-5 rounded-3xl bg-[var(--card)] border border-[var(--border)] p-8 shadow-sm">
        <p className="font-mono-code text-xs font-medium uppercase tracking-[0.12em] text-[var(--primary)]">
          404 · Not Found
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-tight">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
          Tautan yang Anda tuju tidak tersedia atau sudah dipindahkan. Kembali ke beranda untuk melihat paket Arkavia Digital Solution.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 text-sm font-semibold transition-opacity"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
