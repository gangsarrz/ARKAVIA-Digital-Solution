'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Info,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, Dialog, StatusBadge, TabsList, TabTrigger } from '../ui/Primitives';
import { PRODUCTS } from '../../data/products';
import type { Product, ProductCategory } from '../../types';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';
import { formatCurrency } from '../../utils/logic';

const COMPARISON_ROWS: Array<{
  label: { id: string; en: string };
  spark: { id: string; en: string };
  boost: { id: string; en: string };
  comm: { id: string; en: string };
  sign: { id: string; en: string };
  custom: { id: string; en: string };
  isAction?: boolean;
}> = [
  {
    label: { id: 'Tahap Kebutuhan', en: 'Stage Focus' },
    spark: { id: 'Starter (Fondasi)', en: 'Starter (Foundation)' },
    boost: { id: 'Growth (Konsisten)', en: 'Growth (Consistent)' },
    comm: { id: 'Commerce (Katalog)', en: 'Commerce (Catalog)' },
    sign: { id: 'Signature (Custom)', en: 'Signature (Custom)' },
    custom: { id: 'Sesuai Brief', en: 'Per Brief' },
  },
  {
    label: { id: 'Harga Paket Awal', en: 'Package Price' },
    spark: { id: 'Rp379.000', en: 'IDR 379,000' },
    boost: { id: 'Rp989.000', en: 'IDR 989,000' },
    comm: { id: 'Rp2.290.000', en: 'IDR 2,290,000' },
    sign: { id: 'Rp4.390.000', en: 'IDR 4,390,000' },
    custom: { id: 'Quotation', en: 'Quotation' },
  },
  {
    label: { id: 'Jenis Website', en: 'Website Type' },
    spark: { id: 'Web Mini (1 hal)', en: 'Mini Web (1 pg)' },
    boost: { id: 'Katalog (4 hal)', en: 'Catalog (4 pg)' },
    comm: { id: 'Toko Online', en: 'Online Store' },
    sign: { id: 'Custom E-Comm + LP', en: 'Custom E-Comm + LP' },
    custom: { id: 'Booking / API / Custom', en: 'Booking / API / Custom' },
  },
  {
    label: { id: 'Domain & Hosting', en: 'Domain & Hosting' },
    spark: { id: 'Subdomain Arkavia + SSL', en: 'Arkavia subdomain + SSL' },
    boost: { id: '.com/.id thn 1*', en: '.com/.id yr 1*' },
    comm: { id: '.com + Cloud thn 1*', en: '.com + Cloud yr 1*' },
    sign: { id: '.com/.id + Cloud thn 1*', en: '.com/.id + Cloud yr 1*' },
    custom: { id: 'Terpisah / Sesuai Brief', en: 'Separate / Per Brief' },
  },
  {
    label: { id: 'Feed / Reels / Story', en: 'Feed / Reels / Story' },
    spark: { id: '6 / — / 3 cover', en: '6 / — / 3 covers' },
    boost: { id: '12 / 3 / 6', en: '12 / 3 / 6' },
    comm: { id: '16 / 6 / 12', en: '16 / 6 / 12' },
    sign: { id: '24 / 10 / 20', en: '24 / 10 / 20' },
    custom: { id: 'Kuota fleksibel', en: 'Flexible quota' },
  },
  {
    label: { id: 'Estimasi Pengerjaan*', en: 'Est. Timeline*' },
    spark: { id: '3–5 hari kerja', en: '3–5 bus. days' },
    boost: { id: '5–7 hari kerja', en: '5–7 bus. days' },
    comm: { id: '7–14 hari kerja', en: '7–14 bus. days' },
    sign: { id: '14–21 hari kerja', en: '14–21 bus. days' },
    custom: { id: 'Sesuai quotation', en: 'Per quotation' },
  },
  {
    label: { id: 'Batas Revisi', en: 'Revision Limit' },
    spark: { id: '2x revisi', en: '2x revisions' },
    boost: { id: '3x revisi', en: '3x revisions' },
    comm: { id: '3x revisi', en: '3x revisions' },
    sign: { id: '4x revisi', en: '4x revisions' },
    custom: { id: 'Sesuai quotation', en: 'Per quotation' },
  },
  {
    label: { id: 'Garansi Bug Teknis', en: 'Technical Warranty' },
    spark: { id: 'Setup awal', en: 'Initial setup' },
    boost: { id: '30 hari', en: '30 days' },
    comm: { id: '45 hari', en: '45 days' },
    sign: { id: '60 hari', en: '60 days' },
    custom: { id: 'Sesuai kontrak', en: 'Per contract' },
  },
  {
    label: { id: 'Tindak Lanjut', en: 'Next Step' },
    spark: { id: 'Demo Checkout / DP 50%', en: 'Demo Checkout / 50% DP' },
    boost: { id: 'Demo Checkout / DP 50%', en: 'Demo Checkout / 50% DP' },
    comm: { id: 'Demo Checkout / DP 50%', en: 'Demo Checkout / 50% DP' },
    sign: { id: 'Demo Checkout / DP 50%', en: 'Demo Checkout / 50% DP' },
    custom: { id: 'Minta Penawaran', en: 'Request Quote' },
    isAction: true,
  },
];

export function PricingAndComparison() {
  const { locale, t } = useLocale();
  const { addToCart, setCartOpen, showToast, openConsultation } = useApp();
  const [activeTab, setActiveTab] = useState<ProductCategory>('bundling');
  const [smmPeriod, setSmmPeriod] = useState<1 | 3>(1);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [expandedSku, setExpandedSku] = useState<string | null>(null);

  useEffect(() => {
    const onSelectCategory = (event: Event) => {
      const detail = (event as CustomEvent<{ category?: ProductCategory }>).detail;
      if (detail?.category) {
        setActiveTab(detail.category);
      }
    };
    window.addEventListener('arkavia:select-category', onSelectCategory);
    return () => window.removeEventListener('arkavia:select-category', onSelectCategory);
  }, []);

  const visibleProducts = PRODUCTS.filter((p) => p.category === activeTab);

  const handleAdd = (product: Product) => {
    const period = product.category === 'smm' ? smmPeriod : 1;
    addToCart(product.sku, period);
    showToast(`${product.name[locale]} ${t.pricing.addedToast}`);
    setCartOpen(true);
  };

  return (
    <>
      {/* ====================================================================
          SECTION: PRICING & SERVICES CATALOG (#layanan)
          ==================================================================== */}
      <section
        id="layanan"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-20 lg:py-28 border-t border-[var(--border)] scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
                {t.pricing.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] text-balance max-w-2xl">
                {t.pricing.headline}
              </h2>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] max-w-md">
              {t.pricing.subtitle}
            </p>
          </div>

          {/* Draft Price Validation Notice (§5.1) */}
          <div className="mb-8 flex items-start gap-3 p-4 rounded-2xl bg-[var(--muted)]/65 border border-[var(--border)] text-xs leading-relaxed text-[var(--muted-foreground)]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" />
            <p>{t.pricing.draftNotice}</p>
          </div>

          {/* Category Tabs + Optional SMM Period Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <TabsList>
              <TabTrigger layoutId="pricing-cat-pill" active={activeTab === 'bundling'} onClick={() => setActiveTab('bundling')}>
                {t.pricing.tabBundling}
              </TabTrigger>
              <TabTrigger layoutId="pricing-cat-pill" active={activeTab === 'web'} onClick={() => setActiveTab('web')}>
                {t.pricing.tabWeb}
              </TabTrigger>
              <TabTrigger layoutId="pricing-cat-pill" active={activeTab === 'smm'} onClick={() => setActiveTab('smm')}>
                {t.pricing.tabSmm}
              </TabTrigger>
              <TabTrigger layoutId="pricing-cat-pill" active={activeTab === 'addon'} onClick={() => setActiveTab('addon')}>
                {t.pricing.tabAddon}
              </TabTrigger>
            </TabsList>

            <AnimatePresence initial={false}>
              {activeTab === 'smm' && (
                <motion.div
                  key="smm-period-toggle"
                  initial={{ opacity: 0, x: 10, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 6, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center p-1 rounded-2xl bg-[var(--muted)] border border-[var(--border)] text-xs font-semibold self-start sm:self-auto"
                  role="group"
                  aria-label="SMM billing period"
                >
                  {([1, 3] as const).map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setSmmPeriod(period)}
                      className={`relative px-3.5 py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap ${
                        smmPeriod === period
                          ? period === 3
                            ? 'text-[var(--primary-foreground)]'
                            : 'text-[var(--foreground)]'
                          : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      {smmPeriod === period && (
                        <motion.span
                          layoutId="smm-billing-pill"
                          transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                          className={`absolute inset-0 rounded-xl shadow-sm ${
                            period === 3 ? 'bg-[var(--primary)]' : 'bg-[var(--card)] border border-[var(--border)]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {period === 1 ? t.pricing.smm1Month : t.pricing.smm3Months}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Product Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${activeTab === 'smm' ? smmPeriod : 'base'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 md:grid-cols-2 ${
                activeTab === 'addon' ? 'xl:grid-cols-3' : 'xl:grid-cols-4'
              } gap-5`}
            >
              {visibleProducts.map((product, idx) => {
                const displayPrice =
                  product.category === 'smm' && smmPeriod === 3 && product.price3Months
                    ? product.price3Months
                    : product.price;
                const normalSmm =
                  product.category === 'smm' && smmPeriod === 3 ? product.price * 3 : undefined;
                const saveDisplay =
                  product.category === 'smm' && smmPeriod === 3 && product.price3Months
                    ? product.price * 3 - product.price3Months
                    : product.saveAmount;
                const isConsultationOnly = product.availability === 'consultation';
                const isHighlighted = Boolean(product.popular) && !isConsultationOnly;

                return (
                  <motion.article
                    key={product.sku}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: idx * 0.045,
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`ark-card-hover relative flex flex-col justify-between rounded-3xl p-6 ${
                      isHighlighted
                        ? 'bg-[#0B0B0C] dark:bg-[#1D1D25] text-white border border-[var(--primary)] shadow-[0_24px_48px_-16px_rgba(242,72,16,0.28)]'
                        : 'bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]/35 hover:shadow-lg'
                    }`}
                  >
                    <div>
                      {/* Top Stage Label */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`font-mono-code text-[11px] font-medium ${
                            isHighlighted ? 'text-white/60' : 'text-[var(--muted-foreground)]'
                          }`}
                        >
                          {product.stageLabel ? product.stageLabel[locale] : product.sku}
                        </span>
                        {product.badge && (
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                              isHighlighted
                                ? 'bg-white/15 text-white'
                                : 'bg-[var(--muted)] text-[var(--foreground)]'
                            }`}
                          >
                            {product.badge[locale]}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold tracking-tight leading-snug">
                        {product.name[locale]}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed mt-1.5 min-h-[36px] ${
                          isHighlighted ? 'text-white/75' : 'text-[var(--muted-foreground)]'
                        }`}
                      >
                        {product.shortTagline[locale]}
                      </p>

                      {product.idealFor && (
                        <p
                          className={`text-[11px] leading-relaxed mt-3 p-2.5 rounded-xl ${
                            isHighlighted
                              ? 'bg-white/8 text-white/85'
                              : 'bg-[var(--muted)]/60 text-[var(--foreground)]/85'
                          }`}
                        >
                          <strong className="font-semibold">{t.pricing.idealForLabel} </strong>
                          {product.idealFor[locale]}
                        </p>
                      )}

                      {/* Price Block */}
                      <div className={`mt-5 pb-5 border-b ${isHighlighted ? 'border-white/15' : 'border-current/10'}`}>
                        {isConsultationOnly ? (
                          <>
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="font-display text-xl font-bold tracking-tight text-[var(--primary)]">
                                {product.priceLabel
                                  ? product.priceLabel[locale]
                                  : locale === 'id'
                                  ? 'Via Konsultasi'
                                  : 'By Consultation'}
                              </span>
                            </div>
                            <p className="text-[11px] mt-1.5 font-medium text-[var(--muted-foreground)]">
                              {locale === 'id'
                                ? 'Belum tersedia untuk pembelian langsung'
                                : 'Not yet available for direct purchase'}
                            </p>
                          </>
                        ) : (
                          <>
                            {(product.normalPrice || normalSmm) && (
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span
                                  className={`text-xs line-through tabular-nums ${
                                    isHighlighted ? 'text-white/55' : 'text-[var(--muted-foreground)]'
                                  }`}
                                >
                                  {formatCurrency(product.normalPrice || normalSmm || 0, locale)}
                                </span>
                                {saveDisplay && (
                                  <span
                                    className={`text-[11px] font-semibold tabular-nums ${
                                      isHighlighted ? 'text-[#FF8A65]' : 'text-[var(--primary)]'
                                    }`}
                                  >
                                    {t.pricing.saveLabel} {formatCurrency(saveDisplay, locale)}
                                  </span>
                                )}
                              </div>
                            )}
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="font-display text-2xl font-bold tabular-nums tracking-tight">
                                {formatCurrency(displayPrice, locale)}
                              </span>
                              <span
                                className={`text-[11px] font-medium ${
                                  isHighlighted ? 'text-white/60' : 'text-[var(--muted-foreground)]'
                                }`}
                              >
                                {product.category === 'smm'
                                  ? smmPeriod === 3
                                    ? t.pricing.per3Months
                                    : t.pricing.perMonth
                                  : product.billingCycle === 'one_time'
                                  ? t.pricing.oneTime
                                  : ''}
                              </span>
                            </div>

                            <p
                              className={`text-[11px] mt-1.5 font-medium ${
                                isHighlighted ? 'text-white/75' : 'text-[var(--muted-foreground)]'
                              }`}
                            >
                              {product.allowsDp
                                ? `${t.pricing.dpNote} ${formatCurrency(
                                    product.dpAmount || Math.round(product.price * 0.5),
                                    locale
                                  )}`
                                : t.pricing.upfrontNote}
                            </p>
                          </>
                        )}
                      </div>

                      {/* 3–5 Core Features */}
                      <ul className="mt-5 space-y-2.5">
                        {product.features[locale].slice(0, 5).map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed">
                            <Check
                              className="w-4 h-4 shrink-0 mt-0.5 text-[#F24810]"
                              strokeWidth={2.5}
                            />
                            <span className={isHighlighted ? 'text-white/90' : 'text-[var(--foreground)]/90'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Revisions & Timeline Strip */}
                      {(product.revisions || product.estimatedDays) && (
                        <div
                          className={`mt-5 grid grid-cols-2 gap-2 p-2.5 rounded-2xl text-[11px] ${
                            isHighlighted
                              ? 'bg-white/8 text-white/90'
                              : 'bg-[var(--muted)]/60 text-[var(--foreground)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className={`text-[10px] ${isHighlighted ? 'text-white/55' : 'text-[var(--muted-foreground)]'}`}>
                              {locale === 'id' ? 'Revisi' : 'Revisions'}
                            </p>
                            <p className="font-bold truncate">
                              {product.revisions ? product.revisions[locale] : '—'}
                            </p>
                          </div>
                          <div className="min-w-0 border-l border-current/15 pl-2.5">
                            <p className={`text-[10px] ${isHighlighted ? 'text-white/55' : 'text-[var(--muted-foreground)]'}`}>
                              {locale === 'id' ? 'Estimasi*' : 'Timeline*'}
                            </p>
                            <p className="font-bold truncate">
                              {product.estimatedDays
                                ? product.estimatedDays[locale].split('(')[0].trim()
                                : locale === 'id'
                                ? 'Bulanan'
                                : 'Monthly'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons + Progressive Disclosure Accordion */}
                    <div className="mt-5 space-y-2">
                      {isConsultationOnly ? (
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() =>
                            openConsultation(
                              product.stageLabel?.id === 'Creative Design'
                                ? 'Creative Design (Add-On)'
                                : 'Arkavia Care / Maintenance'
                            )
                          }
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[var(--primary)]" />
                          <span>
                            {locale === 'id' ? 'Konsultasikan Layanan' : 'Consult This Service'}
                          </span>
                        </Button>
                      ) : (
                        <Button
                          variant={isHighlighted ? 'primary' : 'secondary'}
                          className="w-full"
                          onClick={() => handleAdd(product)}
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{t.pricing.addToCart}</span>
                        </Button>
                      )}

                      {/* Inline Accordion: Exclusions, Renewals & Full Details */}
                      <div className={`border-t pt-2 ${isHighlighted ? 'border-white/15' : 'border-[var(--border)]'}`}>
                        <button
                          type="button"
                          aria-expanded={expandedSku === product.sku}
                          onClick={() =>
                            setExpandedSku((prev) => (prev === product.sku ? null : product.sku))
                          }
                          className={`w-full flex items-center justify-between gap-2 text-[11px] font-semibold py-1 cursor-pointer transition-opacity hover:opacity-100 ${
                            isHighlighted ? 'text-white/75' : 'text-[var(--muted-foreground)]'
                          }`}
                        >
                          <span>
                            {locale === 'id' ? 'Detail biaya & batasan' : 'Cost & scope details'}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              expandedSku === product.sku ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {expandedSku === product.sku && (
                          <div
                            className={`mt-2 space-y-2.5 text-[11px] leading-relaxed pb-1 ${
                              isHighlighted ? 'text-white/75' : 'text-[var(--muted-foreground)]'
                            }`}
                          >
                            {product.exclusions && product.exclusions[locale].length > 0 && (
                              <div className="space-y-1">
                                <p className="font-semibold">{t.pricing.excludesLabel}</p>
                                <ul className="space-y-1">
                                  {product.exclusions[locale].map((exc) => (
                                    <li key={exc} className="flex items-start gap-1.5 leading-snug">
                                      <X className="w-3 h-3 shrink-0 mt-0.5 opacity-70" />
                                      <span>{exc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {product.renewalNote && <p>{product.renewalNote[locale]}</p>}

                            <button
                              type="button"
                              onClick={() => setDetailProduct(product)}
                              className={`inline-flex items-center gap-1 font-bold hover:underline cursor-pointer ${
                                isHighlighted ? 'text-[#FF8A65]' : 'text-[var(--primary)]'
                              }`}
                            >
                              <span>
                                {locale === 'id' ? 'Lihat rincian lengkap' : 'View full details'}
                              </span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}

              {/* Care & Retainer info cards inside Add-On tab */}
              {activeTab === 'addon' && (
                <>
                  <div className="rounded-3xl p-6 bg-[var(--primary)]/10 border border-[var(--primary)]/25 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center mb-4">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug">
                        {t.pricing.careTitle}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--muted-foreground)] mt-2">
                        {t.pricing.careDesc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openConsultation('Arkavia Care / Maintenance')}
                      className="text-left text-xs font-bold text-[var(--primary)] hover:underline mt-5 cursor-pointer"
                    >
                      {locale === 'id' ? 'Tanyakan Opsi Care Pro →' : 'Ask About Care Pro →'}
                    </button>
                  </div>

                  <div className="rounded-3xl p-6 bg-[var(--muted)] border border-[var(--border)] flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] flex items-center justify-center mb-4">
                        <Users className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug">
                        {t.pricing.bonus2Title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--muted-foreground)] mt-2">
                        {t.pricing.bonus2Desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openConsultation('Social Media Management')}
                      className="text-left text-xs font-bold text-[var(--foreground)] hover:underline mt-5 cursor-pointer"
                    >
                      {locale === 'id' ? 'Diskusikan Retainer →' : 'Discuss Retainer →'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* "Not sure which package fits?" CTA Box (§5.4) */}
          <div className="mt-10 rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                {t.pricing.notSureTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                {t.pricing.notSureDesc}
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => openConsultation('Bundling Website + Social Media')}
              className="shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.pricing.notSureCta}</span>
            </Button>
          </div>

          {/* Transparency Footnote */}
          <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--muted-foreground)] max-w-4xl">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--primary)]" />
            <p>{t.pricing.transparencyNote}</p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION: COMPARISON TABLE (#perbandingan)
          ==================================================================== */}
      <section
        id="perbandingan"
        className="w-full bg-[var(--background)] text-[var(--foreground)] py-16 lg:py-24 border-t border-[var(--border)] scroll-mt-[80px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--muted-foreground)] mb-2">
                {t.compare.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-[1.1]">
                {t.compare.headline}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--muted-foreground)] max-w-sm">
              {t.compare.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-sm">
            <div className="overflow-x-auto ark-scroll" data-lenis-prevent>
              <table className="w-full min-w-[780px] text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--muted)]/70">
                    <th className="sticky left-0 z-10 bg-[var(--muted)] py-4 px-5 font-bold text-[var(--foreground)] min-w-[180px]">
                      {t.compare.colFeature}
                    </th>
                    <th className="py-4 px-4 font-display text-xs font-bold">Spark</th>
                    <th className="py-4 px-4 font-display text-xs font-bold bg-[var(--primary)]/10 text-[var(--foreground)]">
                      Boost
                    </th>
                    <th className="py-4 px-4 font-display text-xs font-bold">Commerce</th>
                    <th className="py-4 px-4 font-display text-xs font-bold">Signature</th>
                    <th className="py-4 px-4 font-display text-xs font-bold">
                      {t.compare.customWa}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label.en} className="hover:bg-[var(--muted)]/30 transition-colors">
                      <td className="sticky left-0 z-10 bg-[var(--card)] py-3.5 px-5 font-semibold text-[var(--foreground)]">
                        {row.label[locale]}
                      </td>
                      <td className="py-3.5 px-4 text-[var(--muted-foreground)] tabular-nums">
                        {row.spark[locale]}
                      </td>
                      <td className="py-3.5 px-4 bg-[var(--primary)]/5 text-[var(--foreground)] tabular-nums">
                        {row.boost[locale]}
                      </td>
                      <td className="py-3.5 px-4 text-[var(--muted-foreground)] tabular-nums">
                        {row.comm[locale]}
                      </td>
                      <td className="py-3.5 px-4 text-[var(--muted-foreground)] tabular-nums">
                        {row.sign[locale]}
                      </td>
                      <td className="py-3.5 px-4 text-[var(--muted-foreground)]">
                        {row.isAction ? (
                          <button
                            type="button"
                            onClick={() => openConsultation('Custom Scope')}
                            className="inline-flex items-center gap-1 font-bold text-[var(--primary)] hover:underline whitespace-nowrap cursor-pointer"
                          >
                            {t.compare.consultBtn}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          row.custom[locale]
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Dialog */}
      <Dialog
        open={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        title={detailProduct?.name[locale]}
        maxWidth="max-w-lg"
      >
        {detailProduct && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-code text-xs text-[var(--muted-foreground)]">
                {detailProduct.stageLabel ? detailProduct.stageLabel[locale] : detailProduct.sku}
              </span>
              {detailProduct.badge && (
                <StatusBadge tone="neutral">{detailProduct.badge[locale]}</StatusBadge>
              )}
            </div>

            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              {detailProduct.shortTagline[locale]}
            </p>

            {detailProduct.idealFor && (
              <p className="text-xs bg-[var(--muted)]/60 p-3 rounded-xl text-[var(--foreground)]/90">
                <strong className="font-semibold">{t.pricing.idealForLabel} </strong>
                {detailProduct.idealFor[locale]}
              </p>
            )}

            <div className="rounded-2xl p-4 bg-[var(--muted)]/60 border border-[var(--border)] flex items-baseline justify-between gap-3 flex-wrap">
              {detailProduct.availability === 'consultation' ? (
                <>
                  <p className="font-display text-xl font-bold text-[var(--primary)]">
                    {detailProduct.priceLabel
                      ? detailProduct.priceLabel[locale]
                      : locale === 'id'
                      ? 'Via Konsultasi'
                      : 'By Consultation'}
                  </p>
                  <p className="text-xs font-semibold text-[var(--muted-foreground)]">
                    {locale === 'id'
                      ? 'Belum tersedia untuk pembelian langsung'
                      : 'Not yet available for direct checkout'}
                  </p>
                </>
              ) : (
                <>
                  <div>
                    {detailProduct.normalPrice && (
                      <p className="text-xs line-through text-[var(--muted-foreground)] tabular-nums">
                        {formatCurrency(detailProduct.normalPrice, locale)}
                      </p>
                    )}
                    <p className="font-display text-2xl font-bold tabular-nums text-[var(--primary)]">
                      {formatCurrency(detailProduct.price, locale)}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-[var(--foreground)]">
                    {detailProduct.allowsDp
                      ? `${t.pricing.dpNote} ${formatCurrency(
                          detailProduct.dpAmount || Math.round(detailProduct.price * 0.5),
                          locale
                        )}`
                      : t.pricing.upfrontNote}
                  </p>
                </>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                {locale === 'id' ? 'Yang Anda Dapatkan' : 'Included Deliverables'}
              </p>
              <ul className="space-y-2">
                {detailProduct.features[locale].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detailProduct.exclusions && detailProduct.exclusions[locale].length > 0 && (
              <div className="space-y-2 pt-3 border-t border-[var(--border)]">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {t.pricing.excludesLabel}
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
                  {detailProduct.exclusions[locale].map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <X className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(detailProduct.estimatedDays || detailProduct.revisions || detailProduct.warranty) && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-[var(--border)] text-xs">
                {detailProduct.estimatedDays && (
                  <div>
                    <p className="text-[var(--muted-foreground)]">
                      {locale === 'id' ? 'Estimasi' : 'Timeline'}
                    </p>
                    <p className="font-bold mt-0.5">{detailProduct.estimatedDays[locale]}</p>
                  </div>
                )}
                {detailProduct.revisions && (
                  <div>
                    <p className="text-[var(--muted-foreground)]">
                      {locale === 'id' ? 'Revisi' : 'Revisions'}
                    </p>
                    <p className="font-bold mt-0.5">{detailProduct.revisions[locale]}</p>
                  </div>
                )}
                {detailProduct.warranty && (
                  <div>
                    <p className="text-[var(--muted-foreground)]">
                      {locale === 'id' ? 'Garansi' : 'Warranty'}
                    </p>
                    <p className="font-bold mt-0.5">{detailProduct.warranty[locale]}</p>
                  </div>
                )}
              </div>
            )}

            {detailProduct.thirdPartyNotes && (
              <p className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)]/50 p-3 rounded-xl">
                {detailProduct.thirdPartyNotes[locale]}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              {detailProduct.availability === 'consultation' ? (
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={() => {
                    const isCreative = detailProduct.stageLabel?.id === 'Creative Design';
                    setDetailProduct(null);
                    openConsultation(
                      isCreative ? 'Creative Design (Add-On)' : 'Arkavia Care / Maintenance'
                    );
                  }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{locale === 'id' ? 'Konsultasikan Layanan' : 'Consult This Service'}</span>
                </Button>
              ) : (
                <>
                  <Button
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    onClick={() => {
                      handleAdd(detailProduct);
                      setDetailProduct(null);
                    }}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.pricing.addToCart}</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      setDetailProduct(null);
                      openConsultation(
                        detailProduct.category === 'smm'
                          ? 'Social Media Management'
                          : detailProduct.category === 'web'
                          ? 'Website Development'
                          : 'Bundling Website + Social Media'
                      );
                    }}
                  >
                    {locale === 'id' ? 'Tanya Dulu' : 'Ask First'}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
