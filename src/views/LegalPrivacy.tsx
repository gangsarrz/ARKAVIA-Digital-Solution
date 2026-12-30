'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '../components/layout/LocaleProvider';
import { useApp } from '../components/layout/AppContext';

export default function LegalPrivacyPage() {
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
          {locale === 'id' ? 'PERLINDUNGAN DATA' : 'DATA PROTECTION'}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase leading-tight">
          {locale === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy'}
        </h1>
        <p className="text-xs text-[var(--muted-foreground)] mt-2">
          {locale === 'id' ? 'Pembaruan terakhir: 28 Desember 2026' : 'Last updated: December 28, 2026'}
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--muted-foreground)]">
        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2">
          <h2 className="font-display text-base font-bold uppercase text-[var(--foreground)]">
            {locale === 'id' ? '1. Data yang Kami Kumpulkan' : '1. Data We Collect'}
          </h2>
          <p>
            {locale === 'id'
              ? 'Kami hanya mengumpulkan informasi yang diperlukan untuk memproses pesanan Anda: nama lengkap, nama bisnis, nomor WhatsApp, alamat email aktif, username media sosial, dan aset brief yang Anda kirimkan.'
              : 'We only collect information required to fulfill your order: full name, brand name, WhatsApp number, active email, social media handle, and brief assets you provide.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2">
          <h2 className="font-display text-base font-bold uppercase text-[var(--foreground)]">
            {locale === 'id' ? '2. Penggunaan Informasi' : '2. How We Use Information'}
          </h2>
          <p>
            {locale === 'id'
              ? 'Data digunakan semata-mata untuk menerbitkan invoice, mengirim notifikasi email otomatis, memverifikasi akses halaman /track, dan mengoordinasikan revisi proyek melalui WhatsApp. Kami tidak menjual atau menyewakan data klien kepada pihak ketiga.'
              : 'Data is strictly used to generate invoices, deliver automated email updates, verify /track lookup access, and coordinate project revisions via WhatsApp. We never sell or rent client data to third parties.'}
          </p>
        </section>

        <section className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-2">
          <h2 className="font-display text-base font-bold uppercase text-[var(--foreground)]">
            {locale === 'id' ? '3. Penyimpanan Prototipe Lokal' : '3. Prototype Local Storage Notice'}
          </h2>
          <p>
            {locale === 'id'
              ? 'Pada versi prototipe frontend ini, keranjang belanja, riwayat pesanan simulasi, pilihan bahasa (ID/EN), dan preferensi tema disimpan secara lokal di peramban Anda (localStorage) tanpa dikirim ke server eksternal.'
              : 'In this frontend prototype, your shopping cart, simulated orders, language selection (ID/EN), and theme preference are stored locally in your browser (localStorage) and are not sent to external servers.'}
          </p>
        </section>
      </div>
    </article>
  );
}
