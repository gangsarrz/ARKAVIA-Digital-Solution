'use client';

import React from 'react';
import { ArrowRight, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Sheet, Button } from '../ui/Primitives';
import { useApp } from './AppContext';
import { useLocale } from './LocaleProvider';
import { PRODUCTS, getProductBySku } from '../../data/products';
import {
  BUNDLE_PAIR_RULES,
  calculateCartTotals,
  detectBundleUpsells,
  formatCurrency,
  getProductUnitPrice,
} from '../../utils/logic';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CartDrawer() {
  const { locale, t } = useLocale();
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateSmmPeriod,
    applyBundleMerge,
    openConsultation,
    navigate,
    showToast,
  } = useApp();

  const upsells = detectBundleUpsells(cart);
  const totals = calculateCartTotals(cart, PRODUCTS, null, 'dp50');

  const handleProceed = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  const handleBrowse = () => {
    setCartOpen(false);
    navigate('/', {}, 'layanan');
  };

  return (
    <Sheet
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={t.cart.title}
    >
      <AnimatePresence mode="wait">
        {cart.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center justify-center text-center px-6 py-16 h-full"
          >
            <div className="w-14 h-14 rounded-2xl bg-[var(--muted)] flex items-center justify-center mb-4 text-[var(--muted-foreground)]">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="font-display text-base font-bold mb-1.5">{t.cart.empty}</p>
            <p className="text-sm text-[var(--muted-foreground)] max-w-xs mb-6">
              {t.cart.emptySub}
            </p>
            <Button variant="primary" onClick={handleBrowse}>
              {t.cart.browseBtn}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="items"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col min-h-full"
          >
            <div className="flex-1 p-5 space-y-4">
              {/* Smart Upsell Bundling Banner */}
              <AnimatePresence initial={false}>
                {upsells.map((rule) => {
                  const ruleIndex = BUNDLE_PAIR_RULES.findIndex(
                    (r) => r.bundleSku === rule.bundleSku
                  );
                  return (
                    <motion.div
                      key={rule.bundleSku}
                      layout
                      initial={{ opacity: 0, y: -10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      data-testid="smart-upsell-banner"
                      className="rounded-2xl p-4 bg-[var(--primary)]/10 border border-[var(--primary)]/30 space-y-2.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5 animate-pulse" />
                        <div className="text-xs leading-relaxed">
                          <p className="font-bold text-[var(--foreground)]">
                            {t.cart.upsellTitle}
                          </p>
                          <p className="text-[var(--muted-foreground)] mt-0.5">
                            {locale === 'id' ? (
                              <>
                                Pasangan Web + SMM di keranjang Anda senilai{' '}
                                <span className="line-through tabular-nums">
                                  {formatCurrency(rule.separateTotal, locale)}
                                </span>
                                . Gabung menjadi{' '}
                                <strong className="text-[var(--foreground)]">
                                  {rule.bundleName} ({formatCurrency(rule.bundlePrice, locale)})
                                </strong>{' '}
                                &mdash; hemat{' '}
                                <strong className="text-[var(--primary)] tabular-nums">
                                  {formatCurrency(rule.saveAmount, locale)}
                                </strong>
                                !
                              </>
                            ) : (
                              <>
                                Your matching Web + SMM pair totals{' '}
                                <span className="line-through tabular-nums">
                                  {formatCurrency(rule.separateTotal, locale)}
                                </span>
                                . Merge into{' '}
                                <strong className="text-[var(--foreground)]">
                                  {rule.bundleName} ({formatCurrency(rule.bundlePrice, locale)})
                                </strong>{' '}
                                and save{' '}
                                <strong className="text-[var(--primary)] tabular-nums">
                                  {formatCurrency(rule.saveAmount, locale)}
                                </strong>
                                !
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        className="w-full"
                        onClick={() => {
                          applyBundleMerge(ruleIndex);
                          showToast(
                            locale === 'id'
                              ? `Digabung ke ${rule.bundleName}! Hemat ${formatCurrency(rule.saveAmount, locale)}`
                              : `Merged into ${rule.bundleName}! Saved ${formatCurrency(rule.saveAmount, locale)}`
                          );
                        }}
                      >
                        {t.cart.upsellBtn} {rule.bundleName}
                      </Button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Cart Items */}
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {cart.map((item) => {
                    const product = getProductBySku(item.sku);
                    if (!product) return null;
                    const unitPrice = getProductUnitPrice(product, item.smmPeriod);
                    return (
                      <motion.div
                        key={item.sku}
                        layout
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24, scale: 0.96 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="rounded-2xl p-4 bg-[var(--muted)]/60 border border-[var(--border)] space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-mono-code text-[10px] font-medium text-[var(--muted-foreground)]">
                              {product.sku}
                            </p>
                            <h3 className="text-sm font-bold text-[var(--foreground)] truncate">
                              {product.name[locale]}
                            </h3>
                            {product.normalPrice && (
                              <p className="text-[11px] text-[var(--muted-foreground)] line-through tabular-nums">
                                {formatCurrency(product.normalPrice, locale)}
                              </p>
                            )}
                            <p className="font-display text-sm font-bold tabular-nums text-[var(--primary)] mt-0.5">
                              {formatCurrency(unitPrice * item.quantity, locale)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.sku)}
                            aria-label={`${t.cart.remove} ${product.name[locale]}`}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[var(--border)] active:scale-90 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-all cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* SMM Period Toggle inside Cart */}
                        {product.category === 'smm' && (
                          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--card)] border border-[var(--border)] text-[11px] font-semibold">
                            {([1, 3] as const).map((period) => (
                              <button
                                key={period}
                                type="button"
                                onClick={() => updateSmmPeriod(item.sku, period)}
                                className={`relative px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                                  item.smmPeriod === period
                                    ? 'text-[var(--primary-foreground)]'
                                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                                }`}
                              >
                                {item.smmPeriod === period && (
                                  <motion.span
                                    layoutId={`cart-smm-${item.sku}`}
                                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                                    className="absolute inset-0 rounded-lg bg-[var(--primary)]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="relative z-10">
                                  {period === 1 ? t.cart.period1 : t.cart.period3}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Arkavia Care Consultation Card (not open for direct purchase) */}
              <div className="w-full text-left rounded-2xl p-4 border border-[var(--border)] bg-[var(--card)] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--foreground)]">
                    {t.cart.carePassTitle}
                  </p>
                  <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-relaxed">
                    {t.cart.carePassSub}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      openConsultation('Arkavia Care / Maintenance');
                    }}
                    className="text-[11px] font-bold text-[var(--primary)] hover:underline mt-1.5 cursor-pointer"
                  >
                    {locale === 'id' ? 'Konsultasikan Kebutuhan Care →' : 'Consult Care Options →'}
                  </button>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer Totals */}
            <div className="border-t border-[var(--border)] bg-[var(--card)] p-5 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">{t.cart.subtotal}</span>
                  <span className="font-display font-bold tabular-nums">
                    {formatCurrency(totals.subtotal, locale)}
                  </span>
                </div>
                {totals.bundleSavings > 0 && (
                  <div className="flex items-center justify-between text-xs text-[var(--status-success)] font-semibold">
                    <span>{t.cart.savings}</span>
                    <span className="tabular-nums">
                      {formatCurrency(totals.bundleSavings, locale)}
                    </span>
                  </div>
                )}
                {totals.dpEligible && (
                  <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                    <span>{t.cart.dpEstimate}</span>
                    <span className="font-semibold tabular-nums text-[var(--foreground)]">
                      {formatCurrency(totals.amountDueNow, locale)}
                    </span>
                  </div>
                )}
              </div>

              <Button
                variant="primary"
                size="lg"
                className="group w-full"
                onClick={handleProceed}
              >
                <span>{t.cart.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
