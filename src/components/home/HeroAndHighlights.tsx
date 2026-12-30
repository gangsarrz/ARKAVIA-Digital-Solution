'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  ShieldCheck,
  Sparkle,
  Target,
  Workflow,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PillCtaButton, StatusBadge } from '../ui/Primitives';
import { OrderOverviewChart } from '../charts/OrderOverviewChart';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';
import { formatCurrency } from '../../utils/logic';

const SNAPSHOT_ORDERS = [
  {
    code: 'ARK-20261228-0042',
    brand: 'Kopi Senja (Concept)',
    pkg: 'Arkavia Boost',
    status: 'DP_PAID' as const,
  },
  {
    code: 'ARK-20261228-0039',
    brand: 'Surya Hampers (Concept)',
    pkg: 'SMM Growth',
    status: 'PAID' as const,
  },
  {
    code: 'ARK-20261228-0035',
    brand: 'Laras Beauty (Concept)',
    pkg: 'Arkavia Commerce',
    status: 'PENDING' as const,
  },
];

const TRUST_ICONS = [Target, ShieldCheck, Workflow, CheckCircle2];

export function HeroAndHighlights() {
  const { locale, t } = useLocale();
  const { navigate, openConsultation } = useApp();
  const { scrollToElement } = useSmoothScroll();
  const [activeRow, setActiveRow] = useState(0);

  const scrollToServices = () => {
    scrollToElement('pilar-layanan', -72);
  };

  return (
    <>
      {/* ====================================================================
          SECTION: HERO — Dark Obsidian Band (Arkavia Brand Identity)
          ==================================================================== */}
      <section className="relative w-full bg-[var(--surface-band)] text-[var(--surface-band-fg)] overflow-x-clip border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 pt-12 md:pt-16 pb-16 md:pb-24">
          {/* Eyebrow + Headline Row */}
          <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="min-w-0">
              <p className="hero-animate text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65 mb-4">
                {t.hero.eyebrow}
              </p>
              <h1 className="hero-animate font-display hero-display-weight text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.03em] text-white max-w-[920px] text-balance">
                {t.hero.headline}
              </h1>
            </div>
            <div
              className="hero-animate hidden lg:flex items-start gap-1 text-[#F24810] shrink-0 pt-8 pr-4"
              aria-hidden="true"
            >
              <Sparkle className="w-10 h-10 fill-[#F24810] -rotate-12" />
              <Sparkle className="w-4 h-4 fill-[#F24810] rotate-12 mt-6" />
            </div>
          </div>

          {/* Lower 3-Column Stage: Left Copy/CTAs (4) + Center Fanned Deck (5) + Right Steps (3) */}
          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left (4 cols): Subtitle + Dual CTAs + 3 Trust Points */}
            <div className="lg:col-span-4 space-y-6">
              <p className="hero-animate text-sm md:text-[15px] leading-[1.65] text-white/75">
                {t.hero.subtitle}
              </p>

              <div className="hero-animate flex flex-wrap items-center gap-4">
                <PillCtaButton
                  label={t.hero.primaryCta}
                  onClick={() => openConsultation()}
                />
                <button
                  type="button"
                  onClick={scrollToServices}
                  className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-white hover:text-[#F24810] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <ul className="hero-animate pt-5 border-t border-white/15 space-y-2">
                {t.hero.trustPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-xs text-white/80">
                    <Check className="w-3.5 h-3.5 text-[#F24810] shrink-0" strokeWidth={2.5} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center (5 cols): 3 Angled Overlapping Showcase Cards */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-8 w-56 h-56 rounded-full bg-[#F24810]/25 blur-3xl"
              />

              <div className="relative w-full max-w-[496px] flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0">
                {/* Card 1: Website Development */}
                <motion.div
                  whileHover={{ y: -8, rotate: -3, scale: 1.03, zIndex: 40 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="hero-card-1 ark-sheen w-full sm:w-[156px] min-h-[214px] rounded-2xl bg-[#16161C] text-white border border-white/15 p-4 flex flex-col justify-between shadow-2xl sm:-rotate-6 sm:-mr-5 sm:mt-8 z-10 cursor-default will-change-transform"
                >
                  <div>
                    <div className="flex items-center justify-between text-[9px] font-mono-code tracking-wider text-white/55 mb-5">
                      <span>{t.hero.cardWebLabel}</span>
                      <Globe className="w-3.5 h-3.5 text-white/70 shrink-0" />
                    </div>
                    <p className="font-display text-[13px] font-bold leading-snug">
                      {t.hero.cardWebTitle}
                    </p>
                    <p className="text-[10px] text-white/60 mt-1.5 leading-relaxed">
                      {t.hero.cardWebMeta}
                    </p>
                  </div>
                  <div className="mt-5 pt-2.5 border-t border-white/10 flex items-center justify-between gap-1.5">
                    <span className="font-mono-code text-[9px] text-white/50">WEB</span>
                    <span className="text-[11px] font-bold tabular-nums text-white whitespace-nowrap">
                      {formatCurrency(949000, locale)}
                    </span>
                  </div>
                </motion.div>

                {/* Card 2: Social Media */}
                <motion.div
                  whileHover={{ y: -10, rotate: 0, scale: 1.03, zIndex: 40 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="hero-card-2 ark-sheen w-full sm:w-[162px] min-h-[222px] rounded-2xl bg-white text-[#0B0B0C] border border-black/10 p-4 flex flex-col justify-between shadow-2xl sm:rotate-2 sm:-mr-2 sm:-mt-8 z-20 cursor-default will-change-transform"
                >
                  <div>
                    <div className="flex items-center justify-between text-[9px] font-mono-code tracking-wider text-[#52525B] mb-5">
                      <span>{t.hero.cardSmmLabel}</span>
                      <Calendar className="w-3.5 h-3.5 text-[#0B0B0C] shrink-0" />
                    </div>
                    <p className="font-display text-[13px] font-bold leading-snug">
                      {t.hero.cardSmmTitle}
                    </p>
                    <p className="text-[10px] text-[#52525B] mt-1.5 leading-relaxed">
                      {t.hero.cardSmmMeta}
                    </p>
                  </div>
                  <div className="mt-5 pt-2.5 border-t border-black/10 flex items-center justify-between gap-1.5">
                    <span className="font-mono-code text-[9px] text-[#52525B]">SMM</span>
                    <span className="text-[11px] font-bold tabular-nums text-[#0B0B0C] whitespace-nowrap">
                      {formatCurrency(699000, locale)}
                    </span>
                  </div>
                </motion.div>

                {/* Card 3: Bundling Growth Stage */}
                <motion.div
                  whileHover={{ y: -10, rotate: 3, scale: 1.03, zIndex: 40 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="hero-card-3 ark-sheen w-full sm:w-[184px] min-h-[252px] rounded-2xl bg-gradient-to-br from-[#FF5E2B] via-[#F24810] to-[#C83405] text-white border border-white/25 p-5 flex flex-col justify-between shadow-[0_24px_56px_-12px_rgba(242,72,16,0.58)] sm:rotate-6 z-30 cursor-default will-change-transform"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[9px] font-mono-code uppercase leading-tight tracking-wider text-white/85">
                      {t.hero.cardBundleLabel}
                    </span>
                    <Layers className="w-4 h-4 shrink-0 text-white/90" />
                  </div>

                  <div className="my-5">
                    <p className="font-display text-lg font-bold tracking-tight lowercase leading-none">
                      arkavia
                    </p>
                    <p className="text-xs font-semibold text-white/90 mt-1.5">
                      {t.hero.cardBundleTitle}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#F24810] text-[10px] font-bold whitespace-nowrap">
                      {t.hero.cardBundleTag}
                    </span>
                    <p className="font-display text-[22px] font-bold tabular-nums leading-tight pt-0.5">
                      {formatCurrency(989000, locale)}
                    </p>
                  </div>
                </motion.div>
              </div>
              <p className="mt-5 text-[11px] text-white/50 text-center">
                {t.hero.deckNote}
              </p>
            </div>

            {/* Right (3 cols): 3 Stacked Workflow Steps */}
            <div className="lg:col-span-3 space-y-5">
              {[
                { num: '01', title: t.hero.step1, sub: t.hero.step1Sub, icon: ArrowUpRight },
                { num: '02', title: t.hero.step2, sub: t.hero.step2Sub, icon: ArrowRight },
                { num: '03', title: t.hero.step3, sub: t.hero.step3Sub, icon: CheckCircle2 },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="hero-animate group flex items-center justify-between gap-3 pb-4 border-b border-white/15 last:border-b-0 last:pb-0"
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="block font-mono-code text-[10px] font-medium text-[#F24810]">
                        {step.num}
                      </span>
                      <p className="text-sm font-bold text-white leading-snug">
                        {step.title}
                      </p>
                      <p className="text-xs text-white/60">{step.sub}</p>
                    </div>
                    <Icon
                      className="w-4 h-4 text-white/55 group-hover:text-[#F24810] transition-colors shrink-0"
                      strokeWidth={2}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: TRUST STRIP (§3.3) — Zero Unverified Claims
          ==================================================================== */}
      <section className="w-full bg-[var(--card)] text-[var(--foreground)] py-12 lg:py-16 border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 space-y-8">
          <p className="font-display text-lg sm:text-xl font-bold leading-snug max-w-2xl">
            {t.trust.heading}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.trust.items.map((item, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div key={item.title} className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-sm font-bold text-[var(--foreground)]">{item.title}</h2>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: PROBLEM & SOLUTION (§3.4)
          ==================================================================== */}
      <section id="tentang" className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-24 scroll-mt-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
                {t.problem.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] max-w-2xl text-balance">
                {t.problem.headline}
              </h2>
            </div>
            <p className="text-sm md:text-[15px] leading-relaxed text-[var(--muted-foreground)] max-w-md">
              {t.problem.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.problem.cards.map((card) => (
              <div
                key={card.num}
                className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 flex flex-col justify-between min-h-[190px] ark-card-hover"
              >
                <span className="font-mono-code text-xs font-medium text-[var(--primary)]">
                  {card.num}
                </span>
                <div className="mt-6 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-[var(--foreground)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-display text-lg sm:text-xl font-bold text-[var(--foreground)]">
              {t.problem.transitionHeading}
            </p>
            <button
              type="button"
              onClick={scrollToServices}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--primary)] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: WHY ARKAVIA (§3.6) + Demo Tracking Preview
          ==================================================================== */}
      <section
        id="keunggulan"
        className="w-full bg-[var(--background)] text-[var(--foreground)] pb-20 lg:pb-28"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)] mb-2.5">
                {t.features.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] max-w-2xl text-balance">
                {t.features.headline}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)] max-w-sm">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Value Rows 01–04 */}
            <div className="lg:col-span-7 relative flex flex-col rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
              <motion.div
                initial={false}
                animate={{ y: `${activeRow * 100}%` }}
                transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.85 }}
                className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-[#0B0B0C] dark:bg-[#1E1E26] z-0 will-change-transform"
                aria-hidden="true"
              />

              {t.features.rows.map((row, index) => {
                const isActive = activeRow === index;
                return (
                  <button
                    key={row.num}
                    type="button"
                    onClick={() => setActiveRow(index)}
                    onMouseEnter={() => setActiveRow(index)}
                    onFocus={() => setActiveRow(index)}
                    className={`relative z-10 w-full h-[144px] sm:h-[112px] text-left px-6 flex items-center justify-between gap-4 border-b border-[var(--border)] last:border-b-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)] transition-colors duration-250 ${
                      isActive ? 'border-transparent' : 'hover:bg-[var(--muted)]/35'
                    }`}
                  >
                    <div className="flex items-center gap-5 min-w-0 flex-1">
                      <span
                        className={`font-mono-code text-xs font-medium shrink-0 transition-colors duration-300 ${
                          isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'
                        }`}
                      >
                        {row.num}
                      </span>

                      <div className="min-w-0 flex-1 flex flex-col justify-center">
                        <motion.p
                          initial={false}
                          animate={{ y: isActive ? 0 : 16 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className={`text-sm sm:text-base leading-snug transition-colors duration-300 will-change-transform ${
                            isActive
                              ? 'font-display font-bold text-white tracking-[-0.01em]'
                              : 'font-bold text-[var(--foreground)]'
                          }`}
                        >
                          {row.title}
                        </motion.p>
                        <motion.p
                          initial={false}
                          animate={{
                            opacity: isActive ? 1 : 0,
                            y: isActive ? 0 : 6,
                          }}
                          transition={{
                            duration: isActive ? 0.26 : 0.14,
                            delay: isActive ? 0.04 : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-xs md:text-[13px] text-white/75 pt-1 leading-relaxed max-w-md sm:line-clamp-2 will-change-transform pointer-events-none"
                        >
                          {row.desc}
                        </motion.p>
                      </div>
                    </div>

                    <motion.span
                      initial={false}
                      animate={{
                        rotate: isActive ? 0 : 45,
                        scale: isActive ? 1.04 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-colors duration-300 will-change-transform ${
                        isActive
                          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
                    </motion.span>
                  </button>
                );
              })}
            </div>

            {/* Right: Order Tracking UI Simulation Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--foreground)]">
                      {t.features.snapshotTitle}
                    </h3>
                    <p className="text-xs text-[var(--primary)] font-semibold mt-0.5">
                      {t.features.snapshotBadge}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/track')}
                    className="text-xs font-semibold text-[var(--primary)] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Track Order →
                  </button>
                </div>

                <OrderOverviewChart />

                <div className="space-y-2 pt-1">
                  {SNAPSHOT_ORDERS.map((ord) => (
                    <button
                      key={ord.code}
                      type="button"
                      onClick={() => navigate('/track', { order: ord.code })}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-[var(--muted)]/55 hover:bg-[var(--muted)] hover:translate-x-0.5 transition-all duration-200 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[var(--foreground)] truncate">
                          {ord.brand}
                        </p>
                        <p className="font-mono-code text-[11px] text-[var(--muted-foreground)] truncate">
                          {ord.code} · {ord.pkg}
                        </p>
                      </div>
                      <StatusBadge
                        tone={
                          ord.status === 'PAID'
                            ? 'success'
                            : ord.status === 'DP_PAID'
                            ? 'warning'
                            : 'neutral'
                        }
                      >
                        {ord.status === 'PAID'
                          ? 'DEMO PAID'
                          : ord.status === 'DP_PAID'
                          ? 'DEMO DP'
                          : 'DEMO PENDING'}
                      </StatusBadge>
                    </button>
                  ))}
                </div>

                <p className="text-[11px] leading-relaxed text-[var(--muted-foreground)]">
                  {t.features.snapshotDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
