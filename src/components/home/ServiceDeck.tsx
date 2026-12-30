'use client';

import React, { useRef } from 'react';
import { ArrowUpRight, Globe, Layers, Palette, Share2 } from 'lucide-react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

type DeckCategory = 'bundling' | 'web' | 'smm' | 'addon';

interface DeckCardItem {
  num: string;
  tag: { id: string; en: string };
  category: DeckCategory;
  title: { id: string; en: string };
  headline: { id: string; en: string };
  desc: { id: string; en: string };
  deliverables: { id: string[]; en: string[] };
  cta: { id: string; en: string };
  consultService?: string;
  surfaceClass: string;
  mutedClass: string;
  borderClass: string;
  pillClass: string;
  badgeClass: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const DECK_CARDS: DeckCardItem[] = [
  {
    num: '01',
    tag: { id: 'WEBSITE DEVELOPMENT', en: 'WEBSITE DEVELOPMENT' },
    category: 'web',
    title: { id: 'Website Development', en: 'Website Development' },
    headline: {
      id: 'Buat Pelanggan Lebih Mudah Menemukan dan Menghubungi Anda.',
      en: 'Make It Easy for Customers to Find and Contact You.',
    },
    desc: {
      id: 'Tampilkan profil, katalog, atau toko online yang rapi di ponsel dan desktop.',
      en: 'Present a clean profile, catalog, or online store across mobile and desktop.',
    },
    deliverables: {
      id: ['Landing Page', 'Profil & Katalog', 'Toko Online', 'SEO Dasar'],
      en: ['Landing Page', 'Profile & Catalog', 'Online Store', 'Basic SEO'],
    },
    cta: { id: 'Lihat Paket Website', en: 'View Web Packages' },
    surfaceClass: 'bg-[#0C0C0F] text-white',
    mutedClass: 'text-white/75',
    borderClass: 'border-white/15',
    pillClass: 'bg-white text-[#0B0B0C] hover:bg-[#F4F4F6]',
    badgeClass: 'bg-white/10 text-white/85',
    icon: Globe,
  },
  {
    num: '02',
    tag: { id: 'SOCIAL MEDIA MANAGEMENT', en: 'SOCIAL MEDIA MANAGEMENT' },
    category: 'smm',
    title: { id: 'Social Media Management', en: 'Social Media Management' },
    headline: {
      id: 'Tampil Aktif dan Rapi Tanpa Repot Bikin Konten.',
      en: 'Stay Active and Polished Without Content Stress.',
    },
    desc: {
      id: 'Perencanaan jadwal, desain visual, dan caption terarah agar brand lebih konsisten.',
      en: 'Planned calendars, cohesive visuals, and clear captions to keep your brand consistent.',
    },
    deliverables: {
      id: ['Kalender Konten', 'Desain Feed & Story', 'Video Ringan*', 'Caption & Laporan*'],
      en: ['Content Calendar', 'Feed & Story Design', 'Light Video*', 'Captions & Report*'],
    },
    cta: { id: 'Lihat Paket Sosmed', en: 'View Social Packages' },
    surfaceClass: 'bg-[#191922] text-white',
    mutedClass: 'text-white/75',
    borderClass: 'border-white/15',
    pillClass: 'bg-white text-[#0B0B0C] hover:bg-[#F4F4F6]',
    badgeClass: 'bg-white/10 text-white/85',
    icon: Share2,
  },
  {
    num: '03',
    tag: { id: 'ADD-ON / KONSULTASI', en: 'ADD-ON / CONSULTATION' },
    category: 'addon',
    title: { id: 'Creative Design & Care', en: 'Creative Design & Care' },
    headline: {
      id: 'Dukungan Visual dan Perawatan Saat Anda Butuh.',
      en: 'Design and Site Upkeep Whenever You Need It.',
    },
    desc: {
      id: 'Materi promo musiman dan perawatan rutin website sesuai kebutuhan bisnis.',
      en: 'Seasonal promo assets and routine site upkeep tailored to your needs.',
    },
    deliverables: {
      id: ['Poster Promo', 'Campaign Page', 'Update Katalog', 'Cek & Backup'],
      en: ['Promo Posters', 'Campaign Page', 'Catalog Edits', 'Checks & Backups'],
    },
    cta: { id: 'Lihat Opsi Add-On', en: 'View Add-On Options' },
    surfaceClass: 'bg-[var(--card)] text-[var(--foreground)]',
    mutedClass: 'text-[var(--muted-foreground)]',
    borderClass: 'border-[var(--border)]',
    pillClass: 'bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-92',
    badgeClass: 'bg-[var(--muted)] text-[var(--foreground)]',
    icon: Palette,
  },
  {
    num: '04',
    tag: { id: 'SOLUSI SATU PINTU', en: 'ALL-IN-ONE SOLUTION' },
    category: 'bundling',
    title: { id: 'Bundling Website + Sosmed', en: 'Website + Social Bundle' },
    headline: {
      id: 'Satu Brief untuk Web dan Konten yang Seragam.',
      en: 'One Brief for Matching Web and Social Presence.',
    },
    desc: {
      id: 'Lebih praktis dan hemat dibandingkan menyewa dua vendor terpisah.',
      en: 'Simpler and more cost-effective than managing two separate vendors.',
    },
    deliverables: {
      id: ['Spark', 'Boost', 'Commerce', 'Signature'],
      en: ['Spark', 'Boost', 'Commerce', 'Signature'],
    },
    cta: { id: 'Bandingkan Bundling', en: 'Compare Bundles' },
    surfaceClass: 'bg-gradient-to-br from-[#FF5E2B] via-[#F24810] to-[#C83405] text-white',
    mutedClass: 'text-white/90',
    borderClass: 'border-white/25',
    pillClass: 'bg-[#0B0B0C] text-white hover:bg-[#1E1E24]',
    badgeClass: 'bg-white text-[#0B0B0C]',
    icon: Layers,
  },
];

function StackingCard({
  card,
  index,
  total,
  progress,
  locale,
  onSelect,
}: {
  card: DeckCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  locale: 'id' | 'en';
  onSelect: (card: DeckCardItem) => void;
}) {
  const Icon = card.icon;
  const targetScale = 1 - (total - 1 - index) * 0.036;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const topOffset = 84 + index * 18;

  return (
    <div style={{ top: `${topOffset}px` }} className="sticky pb-6 sm:pb-8">
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className={`group rounded-[28px] border p-7 sm:p-10 lg:p-12 shadow-[0_-12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_-14px_42px_rgba(0,0,0,0.45)] min-h-[300px] sm:min-h-[340px] lg:min-h-[360px] flex flex-col justify-between will-change-transform ${card.surfaceClass} ${card.borderClass}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono-code text-xs font-medium opacity-75">
              {card.num} / 0{total}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] ${card.badgeClass}`}
            >
              {card.tag[locale]}
            </span>
          </div>
          <span
            className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl border ${card.borderClass} transition-transform duration-300 ease-[cubic-bezier(0.34,1.36,0.64,1)] group-hover:scale-105 group-hover:-rotate-6`}
          >
            <Icon className="w-5 h-5" strokeWidth={2} />
          </span>
        </div>

        <div className="my-7 sm:my-9 max-w-3xl space-y-2.5">
          <h3 className="font-display text-[clamp(1.5rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.06]">
            {card.title[locale]}
          </h3>
          <p className="text-sm sm:text-base font-semibold opacity-95">
            {card.headline[locale]}
          </p>
          <p className={`text-sm leading-relaxed max-w-xl ${card.mutedClass}`}>
            {card.desc[locale]}
          </p>
        </div>

        <div
          className={`pt-5 border-t ${card.borderClass} flex flex-col md:flex-row md:items-center justify-between gap-4`}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium opacity-90">
            {card.deliverables[locale].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-55" />
                {item}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(card)}
            className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-[transform,background-color,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96] shrink-0 ${card.pillClass}`}
          >
            <span>{card.cta[locale]}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </button>
        </div>
      </motion.article>
    </div>
  );
}

export function ServiceDeck() {
  const { locale } = useLocale();
  const { openConsultation } = useApp();
  const { scrollToElement } = useSmoothScroll();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const handleSelectCard = (card: DeckCardItem) => {
    if (card.consultService) {
      openConsultation(card.consultService);
      return;
    }
    window.dispatchEvent(
      new CustomEvent('arkavia:select-category', { detail: { category: card.category } })
    );
    scrollToElement('layanan', -72);
  };

  return (
    <section
      id="pilar-layanan"
      className="w-full bg-[var(--background)] text-[var(--foreground)] py-16 lg:py-24 border-t border-[var(--border)] scroll-mt-[76px]"
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
              {locale === 'id' ? 'LAYANAN KAMI' : 'WHAT WE DO'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] text-balance max-w-2xl">
              {locale === 'id'
                ? 'Pilih Layanan Sesuai Prioritas Saat Ini.'
                : 'Choose Services That Match Today’s Priority.'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] max-w-sm leading-relaxed">
            {locale === 'id'
              ? 'Mulai dari yang paling dibutuhkan, lalu kembangkan bertahap seiring pertumbuhan bisnis.'
              : 'Start with what matters most now and expand gradually as you grow.'}
          </p>
        </div>

        <div ref={containerRef} className="relative">
          {DECK_CARDS.map((card, idx) => (
            <StackingCard
              key={card.num}
              card={card}
              index={idx}
              total={DECK_CARDS.length}
              progress={scrollYProgress}
              locale={locale}
              onSelect={handleSelectCard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
