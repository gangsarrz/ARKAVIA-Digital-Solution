'use client';

import React from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { useLocale } from '../components/layout/LocaleProvider';
import { useApp } from '../components/layout/AppContext';

export default function LegalTermsPage() {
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
          {locale === 'id' ? 'KETENTUAN LAYANAN' : 'SERVICE TERMS'}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase leading-tight">
          {locale === 'id' ? 'Syarat & Ketentuan Layanan' : 'Terms & Conditions'}
        </h1>
        <p className="text-xs text-[var(--muted-foreground)] mt-2">
          {locale === 'id'
            ? 'Konfigurasi awal • Menunggu peninjauan hukum akhir sebelum rilis produksi'
            : 'Initial configuration • Subject to final legal review prior to production release'}
        </p>
      </div>

      <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[var(--muted)]/70 border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" />
        <span>
          {locale === 'id'
            ? 'Status sistem saat ini: prototipe/demo lokal. Transaksi pembayaran sungguhan, webhook backend, dan notifikasi email/WhatsApp otomatis belum diaktifkan.'
            : 'Current system status: local prototype/demo. Live payment transactions, backend webhooks, and automated email/WhatsApp notifications are not active yet.'}
        </span>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--foreground)]/90">
        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '1. Skema Pembayaran DP 50% & Pelunasan 50%' : '1. 50% DP & 50% Settlement Terms'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'Seluruh harga paket tercantum dalam Rupiah (IDR). Skema DP 50% berlaku untuk paket Website dan Bundling guna memulai pengerjaan setelah ruang lingkup disetujui. Pelunasan sisa 50% wajib diselesaikan sebelum penyerahan hasil akhir atau publikasi (go-live) website. Paket Social Media bulanan dibayar di muka, sedangkan Arkavia Care dan layanan add-on ditentukan melalui konsultasi.'
              : 'All package prices are listed in Indonesian Rupiah (IDR). The 50% DP applies to Website and Bundling packages to begin work after scope approval. The remaining 50% must be settled before final handoff or website go-live. Monthly Social Media packages are billed upfront, while Arkavia Care and add-ons are scoped by consultation.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-3">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '2. Batas Revisi & Estimasi Pengerjaan' : '2. Revision Limits & Project Timelines'}
          </h2>
          <ul className="space-y-2 text-[var(--muted-foreground)] list-disc pl-5">
            {locale === 'id' ? (
              <>
                <li><strong>Arkavia Spark / Web Mini:</strong> 2 kali revisi • estimasi 3–5 hari kerja.</li>
                <li><strong>Arkavia Boost / Web Katalog:</strong> 3 kali revisi • estimasi 5–7 hari kerja.</li>
                <li><strong>Arkavia Commerce / Web Toko Online:</strong> 3 kali revisi • estimasi 7–14 hari kerja.</li>
                <li><strong>Arkavia Signature / Web Custom E-Comm:</strong> 4 kali revisi • estimasi 14–21 hari kerja.</li>
                <li>Seluruh timeline dihitung <strong>setelah DP 50% diterima dan seluruh materi dari klien tersedia lengkap</strong>.</li>
                <li>Revisi berlaku sesuai ruang lingkup brief awal dan tidak mencakup penambahan fitur baru atau perombakan konsep total.</li>
              </>
            ) : (
              <>
                <li><strong>Arkavia Spark / Mini Web:</strong> 2 revisions • est. 3–5 business days.</li>
                <li><strong>Arkavia Boost / Catalog Web:</strong> 3 revisions • est. 5–7 business days.</li>
                <li><strong>Arkavia Commerce / Online Store Web:</strong> 3 revisions • est. 7–14 business days.</li>
                <li><strong>Arkavia Signature / Custom E-Comm Web:</strong> 4 revisions • est. 14–21 business days.</li>
                <li>All timelines start <strong>after the 50% DP is received and all client assets are complete</strong>.</li>
                <li>Revisions apply within the agreed brief scope and exclude new features or full concept overhauls.</li>
              </>
            )}
          </ul>
        </section>

        <section className="rounded-3xl bg-[var(--primary)]/10 border border-[var(--primary)]/30 p-6 space-y-3">
          <h2 className="font-display text-base font-bold uppercase text-[var(--primary)]">
            {locale === 'id' ? '3. Domain, Hosting & Biaya Pihak Ketiga' : '3. Domain, Hosting & Third-Party Costs'}
          </h2>
          <p className="text-[var(--foreground)]/90">
            {locale === 'id'
              ? 'Arkavia tidak mengklaim domain atau hosting gratis selamanya. Harga domain, hosting, perpanjangan tahunan (tahun ke-2+), lisensi eksternal, saldo iklan Meta/TikTok Ads, dan biaya transaksi payment gateway toko online (Midtrans/Xendit/Duitku) dijelaskan secara transparan serta menjadi tanggung jawab klien.'
              : 'Arkavia does not claim domain or hosting is free forever. Domain, hosting, annual renewal fees (year 2+), external licenses, Meta/TikTok Ads media budgets, and store payment gateway transaction fees (Midtrans/Xendit/Duitku) are disclosed transparently and borne by the client.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2.5">
          <h2 className="font-display text-base font-bold uppercase">
            {locale === 'id' ? '4. Ketentuan Layanan Custom & Pembatalan' : '4. Custom Scope & Cancellation Terms'}
          </h2>
          <p className="text-[var(--muted-foreground)]">
            {locale === 'id'
              ? 'Proyek dengan ruang lingkup custom mengikuti quotation tertulis yang merinci fitur, batas revisi, jadwal, dan biaya. Ketentuan pembatalan serta pengembalian dana dijelaskan secara terpisah pada halaman '
              : 'Custom-scope projects follow a written quotation specifying features, revision limits, schedule, and pricing. Cancellation and refund terms are detailed separately on the '}
            <button
              type="button"
              onClick={() => navigate('/kebijakan-refund')}
              className="font-semibold text-[var(--primary)] underline cursor-pointer"
            >
              {locale === 'id' ? 'Kebijakan Pembatalan & Refund' : 'Refund & Cancellation Policy'}
            </button>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
