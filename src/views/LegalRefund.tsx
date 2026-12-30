'use client';

import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { useLocale } from '../components/layout/LocaleProvider';
import { useApp } from '../components/layout/AppContext';

export default function LegalRefundPage() {
  const { locale } = useLocale();
  const { navigate } = useApp();

  return (
    <article className="max-w-[820px] mx-auto px-4 md:px-6 py-14 lg:py-20 space-y-8">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{locale === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
      </button>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--primary)] mb-2">
          {locale === 'id' ? 'KEBIJAKAN PEMBATALAN & PENGEMBALIAN' : 'CANCELLATION & REFUND POLICY'}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase leading-tight">
          {locale === 'id' ? 'Kebijakan Pembatalan & Refund' : 'Refund & Cancellation Policy'}
        </h1>
        <p className="text-xs text-[var(--muted-foreground)] mt-2">
          {locale === 'id'
            ? 'Status: Draft transparan — tidak ada transaksi pembayaran sungguhan yang aktif pada tahap ini.'
            : 'Status: Transparent draft — no live payment transactions are active at this stage.'}
        </p>
      </div>

      <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[var(--muted)]/70 border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" />
        <span>
          {locale === 'id'
            ? 'Kebijakan ini disusun secara terbuka sebagai dasar operasional awal tanpa menjanjikan klaim pengembalian otomatis yang belum memiliki dasar operasional. Setiap kasus pembatalan akan ditinjau berdasarkan kesepakatan tertulis, progres pekerjaan, dan biaya pihak ketiga yang telah keluar.'
            : 'This policy serves as a transparent initial baseline without promising automated refund guarantees that lack operational backing. Each cancellation is reviewed against the written agreement, completed milestones, and incurred third-party costs.'}
        </span>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--foreground)]/90">
        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '1. Skema DP 50% & Pelunasan 50%' : '1. 50% DP & 50% Final Settlement'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'DP 50% digunakan untuk mengonfirmasi jadwal dan memulai pengerjaan setelah brief serta materi disepakati. Pelunasan sisa 50% wajib diselesaikan sebelum penyerahan hasil akhir atau publikasi website.'
              : 'The 50% DP confirms scheduling and starts work once the brief and assets are aligned. The remaining 50% is due prior to final deliverable handoff or website publication.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '2. Pembatalan Sebelum Pengerjaan Dimulai' : '2. Cancellation Before Production Begins'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'Apabila pembatalan diajukan secara tertulis sebelum pengerjaan dimulai dan sebelum adanya pembelian domain, hosting, atau layanan pihak ketiga, tim akan meninjau opsi pengembalian dana sesuai biaya administrasi atau pihak ketiga yang mungkin telah timbul.'
              : 'If written cancellation is submitted before production begins and prior to any domain, hosting, or third-party purchases, refund eligibility is reviewed minus any administrative or third-party costs incurred.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '3. Pembatalan Saat Pengerjaan Berlangsung' : '3. Cancellation During Active Work'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'Apabila proyek telah berjalan, DP 50% memperhitungkan waktu dan hasil kerja yang sudah dikerjakan sehingga tidak otomatis dapat dikembalikan penuh. Jika pembatalan berasal dari kendala pihak Arkavia, penyelesaian atau pengembalian proporsional akan dibahas secara tertulis sesuai tahapan yang belum selesai.'
              : 'Once work is underway, the 50% DP reflects reserved capacity and completed effort and is not automatically refundable in full. If cancellation results from an issue on Arkavia’s side, proportional settlement is discussed in writing based on unfinished milestones.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '4. Biaya Pihak Ketiga & Keterlambatan Materi' : '4. Third-Party Fees & Asset Delays'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'Pembelian domain, hosting, perpanjangan tahunan, lisensi eksternal, saldo iklan, dan biaya transaksi payment gateway yang telah dibayarkan ke pihak ketiga berada di luar kendali Arkavia dan tidak dapat dikembalikan melalui Arkavia. Estimasi hari kerja proyek baru berjalan setelah DP diterima dan seluruh materi klien lengkap.'
              : 'Domain registrations, hosting, annual renewals, external licenses, ad spend, and payment gateway fees paid to third parties are outside Arkavia’s control and non-refundable through Arkavia. Project timelines only start after DP receipt and complete client assets.'}
          </p>
        </section>
      </div>
    </article>
  );
}
