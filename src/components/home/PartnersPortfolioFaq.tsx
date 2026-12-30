'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  CreditCard,
  Info,
  MessageCircle,
  Plus,
  Share2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, Dialog, StatusBadge } from '../ui/Primitives';
import { PORTFOLIOS } from '../../data/portfolios';
import { FAQS } from '../../data/faqs';
import type { PortfolioItem } from '../../types';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';

const TECH_PLATFORMS = [
  {
    name: 'WhatsApp Business',
    sub: { id: 'Jalur konsultasi & pemesanan', en: 'Inquiry & ordering channel' },
    icon: MessageCircle,
  },
  {
    name: 'Instagram & TikTok',
    sub: { id: 'Perencanaan & produksi konten', en: 'Content planning & production' },
    icon: Share2,
  },
  {
    name: 'Google Analytics & Maps',
    sub: { id: 'SEO dasar & visibilitas lokal', en: 'Basic SEO & local visibility' },
    icon: BarChart3,
  },
  {
    name: 'Payment Gateway*',
    sub: { id: 'Opsional (Midtrans / Xendit)', en: 'Optional (Midtrans / Xendit)' },
    icon: CreditCard,
  },
];

export function PartnersPortfolioFaq() {
  const { locale, t } = useLocale();
  const { addToCart, setCartOpen, showToast, openConsultation } = useApp();
  const [filter, setFilter] = useState<'all' | 'bundling' | 'web' | 'smm'>('all');
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const filteredPortfolios =
    filter === 'all' ? PORTFOLIOS : PORTFOLIOS.filter((p) => p.category === filter);

  return (
    <>
      {/* ====================================================================
          SECTION: COMPATIBLE PLATFORMS & SELECTED WORK / CASE STUDIES
          ==================================================================== */}
      <section
        id="portofolio"
        className="w-full bg-[var(--surface-band)] text-[var(--surface-band-fg)] py-20 lg:py-28 scroll-mt-[72px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 space-y-20 lg:space-y-24">
          {/* Top Block: Platform Compatibility (zero false partnership claims) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60 mb-3">
                  {t.partners.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-[1.08]">
                  {t.partners.headline}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-white/70 mt-4">
                  {t.partners.subtitle}
                </p>
              </div>

              <div className="pt-6 border-t border-white/15 space-y-3">
                <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug">
                  {t.partners.ctaBoxTitle}
                </p>
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-[#0B0B0C] hover:bg-[#F4F4F6] active:scale-[0.97] text-[11px] font-bold tracking-wide transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>{t.partners.ctaBoxBtn}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {TECH_PLATFORMS.map((platform) => {
                const Icon = platform.icon;
                return (
                  <div
                    key={platform.name}
                    className="ark-sheen rounded-3xl bg-[#F24810] text-white p-7 sm:p-8 min-h-[168px] flex flex-col justify-between shadow-lg hover:-translate-y-1 transition-transform duration-300"
                  >
                    <Icon className="w-6 h-6 text-white shrink-0" strokeWidth={2} />
                    <div className="mt-7">
                      <p className="font-display text-lg font-bold tracking-tight leading-snug">
                        {platform.name}
                      </p>
                      <p className="text-xs text-white/90 mt-1">{platform.sub[locale]}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Portfolio Case Studies (§3.7 & §6) */}
          <div className="border-t border-white/10 pt-16 lg:pt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
                  {t.partners.portfolioEyebrow}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-[1.08]">
                  {t.partners.portfolioHeadline}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed pt-1">
                  {t.partners.portfolioDesc}
                </p>
              </div>

              <div
                className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-2xl bg-white/10 border border-white/10 shrink-0 self-start md:self-end max-w-full overflow-x-auto"
                role="tablist"
                aria-label="Portfolio filter"
              >
                {[
                  { id: 'all', label: t.partners.filterAll },
                  { id: 'web', label: t.partners.filterWeb },
                  { id: 'smm', label: t.partners.filterSmm },
                  { id: 'bundling', label: t.partners.filterBundling },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id as 'all' | 'bundling' | 'web' | 'smm')}
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap active:scale-[0.97] ${
                      filter === tab.id ? 'text-[#0B0B0C]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {filter === tab.id && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredPortfolios.map((item) => {
                  const themeBg =
                    item.previewTheme === 'vermilion'
                      ? 'bg-gradient-to-br from-[#F24810] to-[#B83004] text-white'
                      : item.previewTheme === 'cream'
                      ? 'bg-[#F4F4F6] text-[#0B0B0C]'
                      : item.previewTheme === 'slate'
                      ? 'bg-[#1B1B24] text-white border border-white/10'
                      : 'bg-[#111115] text-white border border-white/15';

                  const mutedText =
                    item.previewTheme === 'cream' ? 'text-[#52525B]' : 'text-white/80';

                  const badgeClass =
                    item.previewTheme === 'cream'
                      ? 'bg-[#0B0B0C] text-white'
                      : 'bg-white/20 text-white';

                  return (
                    <motion.button
                      key={item.id}
                      layout
                      type="button"
                      initial={{ opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setSelectedPortfolio(item)}
                      className={`group ark-sheen text-left rounded-3xl p-7 flex flex-col justify-between min-h-[268px] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl active:scale-[0.99] cursor-pointer ${themeBg}`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeClass}`}
                            >
                              {item.demoLabel[locale]}
                            </span>
                            <span className={`text-[11px] font-semibold ${mutedText}`}>
                              {item.clientType[locale]}
                            </span>
                          </div>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/15 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.36,0.64,1)] group-hover:scale-110 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <p className={`text-[11px] font-medium ${mutedText}`}>
                          {item.servicesLabel[locale]}
                        </p>
                        <h4 className="font-display text-lg md:text-xl font-bold leading-snug">
                          {item.title[locale]}
                        </h4>
                      </div>

                      <div className="mt-7 space-y-3">
                        <p className={`text-sm leading-relaxed ${mutedText}`}>
                          {item.summary[locale]}
                        </p>
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4">
                          {t.partners.viewDetail}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: WHAT YOU CAN EXPECT (§3.10 — Zero Fake Testimonials)
          ==================================================================== */}
      <section
        id="pengalaman"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-24 border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
                {t.expectations.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08]">
                {t.expectations.headline}
              </h2>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] max-w-md leading-relaxed">
              {t.expectations.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.expectations.cards.map((card) => (
              <div
                key={card.num}
                className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 flex flex-col justify-between min-h-[200px] ark-card-hover"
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

          <div className="rounded-3xl bg-[#0B0B0C] dark:bg-[#191922] text-white border border-white/10 p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-xl md:text-2xl font-bold leading-snug">
                {t.expectations.betaTitle}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {t.expectations.betaDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConsultation()}
              className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-92 active:scale-[0.97] text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer"
            >
              <span>{t.expectations.betaCta}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: FAQ ACCORDION (35% / 65% Split)
          ==================================================================== */}
      <section
        id="faq"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                {t.faq.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-[1.08]">
                {t.faq.headline}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                {t.faq.subtitle}
              </p>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-90 text-xs font-bold transition-opacity cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.faq.cta}</span>
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[var(--muted)]/40 transition-colors cursor-pointer"
                    >
                      <span className="text-sm md:text-[15px] font-bold text-[var(--foreground)] leading-snug">
                        {faq.question[locale]}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.05 : 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors duration-250 ${
                          isOpen
                            ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                            : 'bg-[var(--muted)] text-[var(--foreground)]'
                        }`}
                      >
                        <Plus className="w-4 h-4" strokeWidth={2.5} />
                      </motion.span>
                    </button>
                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                          {faq.answer[locale]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Case Study Detail Dialog (§6.5) */}
      <Dialog
        open={Boolean(selectedPortfolio)}
        onClose={() => setSelectedPortfolio(null)}
        title={selectedPortfolio?.title[locale]}
        maxWidth="max-w-2xl"
      >
        {selectedPortfolio && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <StatusBadge tone={selectedPortfolio.statusType === 'self-initiated' ? 'neutral' : 'primary'}>
                {selectedPortfolio.demoLabel[locale]}
              </StatusBadge>
              <span>{selectedPortfolio.clientType[locale]}</span>
              <span>•</span>
              <span>{selectedPortfolio.servicesLabel[locale]}</span>
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[var(--muted)]/70 border border-[var(--border)] text-xs text-[var(--muted-foreground)] leading-relaxed">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" />
              <div>
                <p className="font-semibold text-[var(--foreground)] mb-0.5">
                  {t.partners.contextLabel}
                </p>
                <p>{selectedPortfolio.clientContext[locale]}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  {t.partners.challengeLabel}
                </p>
                <p>{selectedPortfolio.challenge[locale]}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[var(--muted)]/40 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {t.partners.goalsLabel}
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    {selectedPortfolio.goals[locale].map((goal) => (
                      <li key={goal} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[var(--primary)] shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[var(--muted)]/40 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {t.partners.visualLabel}
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    {selectedPortfolio.visualDirection[locale].map((vd) => (
                      <li key={vd} className="flex items-start gap-2">
                        <span className="text-[var(--primary)] font-bold leading-none mt-0.5">•</span>
                        <span>{vd}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  {t.partners.strategyLabel}
                </p>
                <p>{selectedPortfolio.strategy[locale]}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  {t.partners.solutionLabel}
                </p>
                <p>{selectedPortfolio.solution[locale]}</p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1.5">
                  {t.partners.deliverablesLabel}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                  {selectedPortfolio.deliverables[locale].map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)]/60 p-3.5 rounded-xl leading-relaxed">
              <strong className="text-[var(--foreground)]">{t.partners.outcomeLabel}: </strong>
              {selectedPortfolio.metricsNote[locale]}
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  const service = selectedPortfolio.consultServiceValue;
                  setSelectedPortfolio(null);
                  openConsultation(service);
                }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.partners.orderSimilar}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  addToCart(selectedPortfolio.skuRef, 1);
                  showToast(`${selectedPortfolio.skuRef} ${t.pricing.addedToast}`);
                  setSelectedPortfolio(null);
                  setCartOpen(true);
                }}
              >
                {t.partners.inspectPackage}
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
