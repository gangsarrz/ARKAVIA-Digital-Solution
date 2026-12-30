import type { CartItem, Locale, Order, Product } from '../types';
import { ARKAVIA_CONFIG } from '../config/site';

export const ARKAVIA_WA_NUMBER = ARKAVIA_CONFIG.whatsappNumber;

export const BUNDLE_PAIR_RULES: Array<{
  webSku: string;
  smmSku: string;
  bundleSku: string;
  bundleName: string;
  bundlePrice: number;
  separateTotal: number;
  saveAmount: number;
}> = [
  {
    webSku: 'WEB-MINI',
    smmSku: 'SMM-STR',
    bundleSku: 'BND-SPARK',
    bundleName: 'Arkavia Spark',
    bundlePrice: 379000,
    separateTotal: 658000,
    saveAmount: 279000,
  },
  {
    webSku: 'WEB-KAT',
    smmSku: 'SMM-GRW',
    bundleSku: 'BND-BOOST',
    bundleName: 'Arkavia Boost',
    bundlePrice: 989000,
    separateTotal: 1648000,
    saveAmount: 659000,
  },
  {
    webSku: 'WEB-ECOM',
    smmSku: 'SMM-ACT',
    bundleSku: 'BND-COMM',
    bundleName: 'Arkavia Commerce',
    bundlePrice: 2290000,
    separateTotal: 3480000,
    saveAmount: 1190000,
  },
  {
    webSku: 'WEB-CUST',
    smmSku: 'SMM-PRO',
    bundleSku: 'BND-SIGN',
    bundleName: 'Arkavia Signature',
    bundlePrice: 4390000,
    separateTotal: 6380000,
    saveAmount: 1990000,
  },
];

export const VALID_COUPONS: Record<string, { discountPercent: number; label: string }> = {
  HEMAT10: { discountPercent: 10, label: 'Diskon 10%' },
};

export function formatCurrency(amount: number, locale: Locale = 'id'): string {
  const safeAmount = Math.round(amount);
  if (locale === 'en') {
    return `IDR ${safeAmount.toLocaleString('en-US')}`;
  }
  return `Rp${safeAmount.toLocaleString('id-ID')}`;
}

export function getProductUnitPrice(product: Product, smmPeriod: 1 | 3): number {
  if (product.category === 'smm' && smmPeriod === 3 && product.price3Months) {
    return product.price3Months;
  }
  return product.price;
}

export function getSmm3MonthSavings(product: Product): number {
  if (product.category !== 'smm' || !product.price3Months) return 0;
  return product.price * 3 - product.price3Months;
}

export function detectBundleUpsells(items: CartItem[]) {
  const skuSet = new Set(items.map((item) => item.sku));
  return BUNDLE_PAIR_RULES.filter(
    (rule) => skuSet.has(rule.webSku) && skuSet.has(rule.smmSku) && !skuSet.has(rule.bundleSku)
  );
}

export function mergeBundleInCart(
  items: CartItem[],
  rule: (typeof BUNDLE_PAIR_RULES)[number]
): CartItem[] {
  const filtered = items.filter((item) => item.sku !== rule.webSku && item.sku !== rule.smmSku);
  const existingBundle = filtered.find((item) => item.sku === rule.bundleSku);
  if (existingBundle) {
    return filtered;
  }
  return [{ sku: rule.bundleSku, quantity: 1, smmPeriod: 1 }, ...filtered];
}

export function canUseDp50(items: CartItem[], catalog: Product[]): boolean {
  if (items.length === 0) return false;
  return items.some((item) => {
    const product = catalog.find((p) => p.sku === item.sku);
    return Boolean(product?.allowsDp);
  });
}

export function calculateCartTotals(
  items: CartItem[],
  catalog: Product[],
  couponCode: string | null,
  paymentScheme: 'dp50' | 'full'
) {
  let subtotal = 0;
  let bundleSavings = 0;
  let hasWebOrBundling = false;
  let hasSmmOrBundling = false;

  for (const item of items) {
    const product = catalog.find((p) => p.sku === item.sku);
    if (!product) continue;
    const unitPrice = getProductUnitPrice(product, item.smmPeriod);
    subtotal += unitPrice * item.quantity;
    if (product.saveAmount) {
      bundleSavings += product.saveAmount * item.quantity;
    } else if (product.category === 'smm' && item.smmPeriod === 3) {
      bundleSavings += getSmm3MonthSavings(product) * item.quantity;
    }
    if (product.category === 'web' || product.category === 'bundling') {
      hasWebOrBundling = true;
    }
    if (product.category === 'smm' || product.category === 'bundling') {
      hasSmmOrBundling = true;
    }
  }

  const normalizedCoupon = couponCode ? couponCode.trim().toUpperCase() : '';
  const couponMeta = normalizedCoupon ? VALID_COUPONS[normalizedCoupon] : undefined;
  const discountAmount = couponMeta
    ? Math.round((subtotal * couponMeta.discountPercent) / 100)
    : 0;

  const totalAmount = Math.max(0, subtotal - discountAmount);
  const dpEligible = canUseDp50(items, catalog);
  const effectiveScheme: 'dp50' | 'full' = dpEligible ? paymentScheme : 'full';
  const amountDueNow =
    effectiveScheme === 'dp50' ? Math.round(totalAmount * 0.5) : totalAmount;
  const remainingBalance = totalAmount - amountDueNow;

  return {
    subtotal,
    bundleSavings,
    couponCode: couponMeta ? normalizedCoupon : null,
    discountAmount,
    totalAmount,
    dpEligible,
    effectiveScheme,
    amountDueNow,
    remainingBalance,
    hasWebOrBundling,
    hasSmmOrBundling,
  };
}

export function validateWhatsApp(input: string): boolean {
  const cleaned = input.replace(/[\s\-().]/g, '');
  return /^(08|\+628|628)\d{7,12}$/.test(cleaned);
}

export function validateEmail(input: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.trim());
}

export function generateOrderCode(date: Date = new Date(), randomSuffix?: number): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const suffix =
    typeof randomSuffix === 'number'
      ? String(randomSuffix).padStart(4, '0')
      : String(Math.floor(1000 + Math.random() * 9000));
  return `ARK-${yyyy}${mm}${dd}-${suffix}`;
}

export function buildWhatsAppUrl(message: string, phone: string = ARKAVIA_CONFIG.whatsappNumber): string {
  const digits = phone.replace(/\D/g, '');
  if (!/^\d{9,15}$/.test(digits)) {
    return '';
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTrackingUrl(orderCode: string, origin?: string): string {
  const base =
    origin ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  return `${base}/#/track?order=${encodeURIComponent(orderCode.trim().toUpperCase())}`;
}

export function verifyOrderLookup(
  orders: Order[],
  rawOrderCode: string,
  rawVerification: string
): Order | null {
  const code = rawOrderCode.trim().toUpperCase();
  const verify = rawVerification.trim().toLowerCase();
  if (!code || !verify) return null;

  const matched = orders.find((o) => o.orderCode.toUpperCase() === code);
  if (!matched) return null;

  const emailMatch = matched.brief.email.trim().toLowerCase() === verify;
  const cleanedWa = matched.brief.whatsapp.replace(/\D/g, '');
  const last4Wa = cleanedWa.slice(-4);
  const waMatch = verify.length === 4 && /^\d{4}$/.test(verify) && last4Wa === verify;

  return emailMatch || waMatch ? matched : null;
}
