'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { CheckCircle2, Compass, Layers } from 'lucide-react';
import { useLocale } from '../layout/LocaleProvider';

const RHYTHM_PHASES = [
  {
    code: 'FASE 01',
    word: { id: 'BRIEF', en: 'BRIEF' },
    tag: { id: 'Cepat & Online', en: 'Quick & Online' },
    title: { id: 'Satu Brief untuk Semua', en: 'One Unified Brief' },
    desc: {
      id: 'Cukup isi kebutuhan sekali agar tim web dan konten langsung satu arah.',
      en: 'Share your goals once so web and content teams stay aligned.',
    },
    metric: '1×',
    metricLabel: { id: 'Brief Awal', en: 'Single Brief' },
    icon: Compass,
  },
  {
    code: 'FASE 02',
    word: { id: 'BANGUN', en: 'BUILD' },
    tag: { id: 'Kerja Paralel', en: 'Parallel Work' },
    title: { id: 'Web & Konten Serentak', en: 'Web & Content in Sync' },
    desc: {
      id: 'Website dibangun sementara konten disiapkan dengan tampilan yang senada.',
      en: 'Your site launches while matching content gets produced in parallel.',
    },
    metric: '2×',
    metricLabel: { id: 'Divisi Aktif', en: 'Active Teams' },
    icon: Layers,
  },
  {
    code: 'FASE 03',
    word: { id: 'RILIS', en: 'LAUNCH' },
    tag: { id: 'Siap Dipakai', en: 'Ready to Use' },
    title: { id: 'Pantau, Setujui, Rilis', en: 'Track, Approve, Launch' },
    desc: {
      id: 'Cek progres lewat kode pesanan di Track Order sebelum website resmi tayang.',
      en: 'Track milestones via your order code before your site goes live.',
    },
    metric: '50%',
    metricLabel: { id: 'DP Awal', en: 'To Start' },
    icon: CheckCircle2,
  },
];

function RhythmWordRow({
  phase,
  index,
  isActive,
  locale,
}: {
  phase: (typeof RHYTHM_PHASES)[number];
  index: number;
  isActive: boolean;
  locale: 'id' | 'en';
}) {
  return (
    <div className="flex items-baseline gap-4 sm:gap-8 py-2.5 sm:py-3 border-b border-[var(--border)]/60 last:border-b-0">
      <span
        className={`font-mono-code text-[11px] font-medium tracking-[0.06em] w-16 shrink-0 transition-colors duration-300 ${
          isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]/60'
        }`}
      >
        {phase.code}
      </span>
      <motion.div
        initial={false}
        animate={{
          opacity: isActive ? 1 : 0.2,
          x: isActive ? 10 : 0,
        }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 will-change-transform"
      >
        <span
          className={`font-display text-[clamp(2.2rem,5.2vw,4.55rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] transition-colors duration-300 ${
            isActive
              ? index === 1
                ? 'text-[var(--primary)]'
                : 'text-[var(--foreground)]'
              : 'text-[var(--foreground)]'
          }`}
        >
          {phase.word[locale]}
        </span>
        {isActive && (
          <motion.span
            layoutId="rhythm-active-dot"
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="hidden sm:inline-block w-3 h-3 rounded-full bg-[var(--primary)] shrink-0"
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}

export function KineticRhythm() {
  const { locale } = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.36) {
      setActiveIndex(0);
    } else if (latest < 0.7) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const activePhase = RHYTHM_PHASES[activeIndex];
  const ActiveIcon = activePhase.icon;

  return (
    <section
      ref={trackRef}
      aria-label={locale === 'id' ? 'Ritme Pengerjaan Arkavia' : 'Arkavia Workflow Rhythm'}
      className="relative w-full bg-[var(--card)] text-[var(--foreground)] border-t border-[var(--border)] lg:min-h-[175vh]"
    >
      {/* Desktop Sticky Editorial Stage */}
      <div className="hidden lg:flex sticky top-0 h-screen items-center">
        <div className="w-full max-w-[1200px] mx-auto px-8">
          <div className="rounded-[32px] border border-[var(--border)] bg-[var(--background)] overflow-hidden">
            {/* Hairline Editorial Top Bar */}
            <div className="flex items-center justify-between px-8 py-4 border-b border-[var(--border)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
              <span>{locale === 'id' ? 'ALUR EKSEKUSI SATU PINTU' : 'ONE-ROOF EXECUTION RHYTHM'}</span>
              <span className="tabular-nums font-bold text-[var(--foreground)]">0{activeIndex + 1} / 03</span>
            </div>

            {/* Progress Hairline */}
            <div className="w-full h-[2px] bg-[var(--border)] overflow-hidden">
              <motion.div
                style={{ scaleX: barScaleX, transformOrigin: 'left center' }}
                className="h-full bg-[var(--primary)] will-change-transform"
              />
            </div>

            {/* Main Grid: Monumental Stacked Words + Live Stage Preview Card */}
            <div className="grid grid-cols-12 gap-8 items-center p-10 xl:p-12">
              <div className="col-span-7">
                {RHYTHM_PHASES.map((phase, idx) => (
                  <RhythmWordRow
                    key={phase.code}
                    phase={phase}
                    index={idx}
                    isActive={activeIndex === idx}
                    locale={locale}
                  />
                ))}
              </div>

              <div className="col-span-5">
                <motion.div
                  key={`${activePhase.code}-${locale}`}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-8 shadow-sm min-h-[290px] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[var(--muted)] text-[11px] font-bold text-[var(--foreground)]">
                      {activePhase.tag[locale]}
                    </span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                      <ActiveIcon className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="my-6">
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight leading-snug">
                      {activePhase.title[locale]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--muted-foreground)] mt-2.5">
                      {activePhase.desc[locale]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex items-baseline justify-between">
                    <span className="font-display text-3xl font-bold text-[var(--primary)] tabular-nums">
                      {activePhase.metric}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                      {activePhase.metricLabel[locale]}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Layout */}
      <div className="lg:hidden max-w-[1200px] mx-auto px-4 md:px-6 py-16 space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
          {locale === 'id' ? 'ALUR EKSEKUSI SATU PINTU' : 'ONE-ROOF EXECUTION RHYTHM'}
        </p>
        <div className="space-y-4">
          {RHYTHM_PHASES.map((phase, idx) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: idx * 0.06, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-[var(--background)] border border-[var(--border)] p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] font-medium text-[var(--primary)]">
                    {phase.code}
                  </span>
                  <Icon className="w-4 h-4 text-[var(--muted-foreground)]" />
                </div>
                <p className="font-display text-3xl font-bold uppercase tracking-tight leading-none">
                  {phase.word[locale]}
                </p>
                <p className="text-sm font-bold text-[var(--foreground)] pt-1">
                  {phase.title[locale]}
                </p>
                <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                  {phase.desc[locale]}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
