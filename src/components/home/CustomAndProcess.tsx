'use client';

import React, { useState } from 'react';
import { Code2, Layers, ShieldAlert } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PillCtaButton, TabsList, TabTrigger } from '../ui/Primitives';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';

type ProcessTab = 'overview' | 'web' | 'smm' | 'bundling';

const PROCESS_STEPS: Record<
  ProcessTab,
  Array<{ num: string; title: { id: string; en: string }; desc: { id: string; en: string } }>
> = {
  overview: [
    {
      num: '01',
      title: { id: 'Diskusi Awal', en: 'Discover' },
      desc: {
        id: 'Ceritakan tujuan dan tantangan bisnis Anda.',
        en: 'Share your goals and key challenges.',
      },
    },
    {
      num: '02',
      title: { id: 'Rencana Jelas', en: 'Plan' },
      desc: {
        id: 'Kami kirim rekomendasi, biaya, dan jadwal.',
        en: 'Receive clear scope, cost, and timeline.',
      },
    },
    {
      num: '03',
      title: { id: 'Produksi', en: 'Create' },
      desc: {
        id: 'Dikerjakan sesuai brief yang sudah disepakati.',
        en: 'Built strictly per approved brief.',
      },
    },
    {
      num: '04',
      title: { id: 'Review', en: 'Review' },
      desc: {
        id: 'Tinjau hasil sesuai batas revisi paket.',
        en: 'Review drafts within your revision quota.',
      },
    },
    {
      num: '05',
      title: { id: 'Serah Terima', en: 'Deliver' },
      desc: {
        id: 'Akses diserahkan lengkap dengan opsi perawatan.',
        en: 'Full handoff with optional care support.',
      },
    },
  ],
  web: [
    {
      num: '01',
      title: { id: 'Brief Web', en: 'Web Brief' },
      desc: {
        id: 'Tentukan halaman utama dan kirim materi bisnis.',
        en: 'Set page goals and share core assets.',
      },
    },
    {
      num: '02',
      title: { id: 'Desain & Build', en: 'Design & Build' },
      desc: {
        id: 'Tampilan responsif, tombol WA, dan SEO dasar.',
        en: 'Responsive layout, WhatsApp CTAs, and basic SEO.',
      },
    },
    {
      num: '03',
      title: { id: 'Review & Lunas', en: 'Review & Settle' },
      desc: {
        id: 'Cek pratinjau, revisi sesuai kuota, lalu pelunasan.',
        en: 'Preview, revise within quota, then settle.',
      },
    },
    {
      num: '04',
      title: { id: 'Rilis', en: 'Go-Live' },
      desc: {
        id: 'Website tayang beserta panduan pemakaian.',
        en: 'Launch live with clear usage guidance.',
      },
    },
  ],
  smm: [
    {
      num: '01',
      title: { id: 'Pilar Konten', en: 'Content Pillars' },
      desc: {
        id: 'Tentukan arah visual, topik, dan target audiens.',
        en: 'Align on visual tone, topics, and audience.',
      },
    },
    {
      num: '02',
      title: { id: 'Produksi', en: 'Production' },
      desc: {
        id: 'Susun desain, video ringan, caption, dan jadwal.',
        en: 'Create designs, light videos, captions, and schedule.',
      },
    },
    {
      num: '03',
      title: { id: 'Persetujuan', en: 'Approval' },
      desc: {
        id: 'Cek materi sebelum tayang sesuai batas revisi.',
        en: 'Approve batches before posting.',
      },
    },
    {
      num: '04',
      title: { id: 'Tayang & Evaluasi', en: 'Publish & Review' },
      desc: {
        id: 'Konten terjadwal plus laporan ringkas sesuai paket.',
        en: 'Scheduled posting plus summary report.',
      },
    },
  ],
  bundling: [
    {
      num: '01',
      title: { id: '1× Brief', en: '1× Brief' },
      desc: {
        id: 'Cukup sekali isi brief untuk web dan sosmed.',
        en: 'One brief covers both web and social.',
      },
    },
    {
      num: '02',
      title: { id: 'Kerja Paralel', en: 'Parallel Build' },
      desc: {
        id: 'Tim web dan konten bekerja dalam satu koordinasi.',
        en: 'Web and content progress in one team.',
      },
    },
    {
      num: '03',
      title: { id: 'Cek Selaras', en: 'Unified Check' },
      desc: {
        id: 'Warna, pesan, dan ajakan bertindak dicek seragam.',
        en: 'Visuals, copy, and CTAs verified together.',
      },
    },
    {
      num: '04',
      title: { id: 'Rilis Bersama', en: 'Joint Launch' },
      desc: {
        id: 'Website dan jadwal konten siap jalan bersamaan.',
        en: 'Site and content calendar launch together.',
      },
    },
  ],
};

export function CustomAndProcess() {
  const { locale, t } = useLocale();
  const { openConsultation, navigate } = useApp();
  const [activeTab, setActiveTab] = useState<ProcessTab>('overview');

  return (
    <>
      {/* ====================================================================
          SECTION: CUSTOM & MAINTENANCE SPLIT BANNER
          ==================================================================== */}
      <section
        id="custom"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-28 border-t border-[var(--border)] scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left (5 cols): Two Tilted Concept Cards */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[#F24810]/18 blur-3xl"
              />
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 w-full max-w-[440px]">
                <motion.div
                  whileHover={{ y: -8, rotate: -3, zIndex: 30 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="ark-sheen w-full sm:w-[210px] min-h-[280px] rounded-3xl bg-[#0B0B0C] dark:bg-[#181820] text-white border border-white/10 p-6 flex flex-col justify-between shadow-2xl sm:-rotate-6 sm:-mr-10 sm:mt-8 z-10 cursor-default will-change-transform"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code text-white/60 uppercase">
                    <span>CARE PRO</span>
                    <Layers className="w-4 h-4 text-[#F24810]" />
                  </div>
                  <div className="my-6">
                    <p className="font-display text-lg font-bold leading-snug">
                      {t.custom.card2Title}
                    </p>
                    <p className="text-xs text-white/65 mt-2 leading-relaxed">
                      {t.custom.card2Sub}
                    </p>
                  </div>
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-white/50">
                    ONGOING SUPPORT
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -10, rotate: 1, zIndex: 30 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="ark-sheen w-full sm:w-[225px] min-h-[300px] rounded-3xl bg-gradient-to-br from-[#FF5E2B] via-[#F24810] to-[#C83405] text-white border border-white/20 p-6 flex flex-col justify-between shadow-[0_28px_56px_-16px_rgba(242,72,16,0.42)] sm:rotate-3 z-20 cursor-default will-change-transform"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code text-white/85 uppercase">
                    <span>CUSTOM</span>
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div className="my-6">
                    <p className="font-display text-xl font-bold tracking-tight lowercase leading-none mb-2">
                      arkavia
                    </p>
                    <p className="font-display text-lg font-bold leading-snug">
                      {t.custom.card1Title}
                    </p>
                    <p className="text-xs text-white/85 mt-2 leading-relaxed">
                      {t.custom.card1Sub}
                    </p>
                  </div>
                  <span className="inline-flex self-start items-center px-3 py-1 rounded-full bg-white text-[#0B0B0C] text-[11px] font-bold whitespace-nowrap">
                    Quotation
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Right (7 cols): Heading + Chips + Principles + CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
                  {t.custom.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08]">
                  {t.custom.headline}
                </h2>
                <p className="text-sm md:text-[15px] leading-relaxed text-[var(--muted-foreground)] mt-3 max-w-xl">
                  {t.custom.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.custom.chips.map((chip) => (
                  <div
                    key={chip}
                    className="flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[var(--card)] border border-[var(--border)] text-xs sm:text-[13px] font-bold text-[var(--foreground)]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--primary)] shrink-0" aria-hidden="true" />
                    <span>{chip}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[var(--muted)]/75 border border-[var(--border)]/60 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[var(--primary)] shrink-0" />
                  <span>{t.custom.termsTitle}</span>
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[var(--muted-foreground)] leading-relaxed">
                  {t.custom.terms.map((term) => (
                    <li key={term} className="flex items-start gap-2">
                      <span className="text-[var(--primary)] font-bold leading-none mt-1" aria-hidden="true">
                        •
                      </span>
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => navigate('/kebijakan-refund')}
                  className="text-[11px] font-semibold text-[var(--primary)] hover:underline cursor-pointer"
                >
                  {locale === 'id' ? 'Baca Draft Kebijakan Pembatalan & Refund →' : 'Read Draft Refund & Cancellation Policy →'}
                </button>
              </div>

              <div className="pt-1">
                <PillCtaButton
                  label={t.custom.cta}
                  onClick={() => openConsultation('Custom Scope')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: HOW WE WORK (§3.8 — 5 Core Steps + Service Tabs)
          ==================================================================== */}
      <section
        id="cara-kerja"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-24 border-t border-[var(--border)] scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
                  {t.process.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] max-w-2xl">
                  {t.process.headline}
                </h2>
              </div>

              <TabsList>
                {t.process.tabs.map((tab) => (
                  <TabTrigger
                    key={tab.id}
                    layoutId="process-workflow-pill"
                    active={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id as ProcessTab)}
                  >
                    {tab.label}
                  </TabTrigger>
                ))}
              </TabsList>
            </div>

            <PillCtaButton
              label={t.process.cta}
              onClick={() => openConsultation()}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 md:grid-cols-2 ${
                activeTab === 'overview' ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
              } gap-4`}
            >
              {PROCESS_STEPS[activeTab].map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 flex flex-col justify-between min-h-[208px] ark-card-hover"
                >
                  <span className="font-display text-2xl font-bold text-[var(--primary)] leading-none">
                    {step.num}
                  </span>
                  <div className="mt-7 space-y-2">
                    <h3 className="text-sm sm:text-[15px] font-bold text-[var(--foreground)] leading-snug">
                      {step.title[locale]}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {step.desc[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
