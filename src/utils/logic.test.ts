import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import { SEED_ORDERS } from '../data/seedOrders';
import {
  formatCurrency,
  detectBundleUpsells,
  mergeBundleInCart,
  calculateCartTotals,
  validateWhatsApp,
  validateEmail,
  generateOrderCode,
  buildWhatsAppUrl,
  buildTrackingUrl,
  verifyOrderLookup,
} from './logic';

test('formatCurrency formats Indonesian and English IDR accurately', () => {
  assert.equal(formatCurrency(379000, 'id'), 'Rp379.000');
  assert.equal(formatCurrency(379000, 'en'), 'IDR 379,000');
  assert.equal(formatCurrency(4390000, 'en'), 'IDR 4,390,000');
});

test('bundle pricing, revisions, and timelines match configured business decisions', () => {
  const expected: Record<string, { price: number; rev: string; days: string }> = {
    'BND-SPARK': { price: 379000, rev: '2x revisi', days: '3–5 hari kerja' },
    'BND-BOOST': { price: 989000, rev: '3x revisi', days: '5–7 hari kerja' },
    'BND-COMM': { price: 2290000, rev: '3x revisi', days: '7–14 hari kerja' },
    'BND-SIGN': { price: 4390000, rev: '4x revisi', days: '14–21 hari kerja' },
  };
  for (const [sku, spec] of Object.entries(expected)) {
    const product = PRODUCTS.find((p) => p.sku === sku);
    assert.ok(product, `Missing ${sku}`);
    assert.equal(product.price, spec.price);
    assert.equal(product.dpAmount, Math.round(spec.price * 0.5));
    assert.equal(product.revisions?.id, spec.rev);
    assert.ok(product.estimatedDays?.id.includes(spec.days));
  }
});

test('all Care & Add-On services are consultation-only and not open for direct purchase', () => {
  const addons = PRODUCTS.filter((p) => p.category === 'addon');
  assert.ok(addons.length >= 4);
  for (const addon of addons) {
    assert.equal(addon.availability, 'consultation', `${addon.sku} must be consultation-only`);
  }
});

test('detectBundleUpsells detects matching standalone Web + SMM pairs and merges cleanly', () => {
  const cart = [
    { sku: 'WEB-MINI', quantity: 1, smmPeriod: 1 as const },
    { sku: 'SMM-STR', quantity: 1, smmPeriod: 1 as const },
  ];
  const upsells = detectBundleUpsells(cart);
  assert.equal(upsells.length, 1);
  assert.equal(upsells[0].bundleSku, 'BND-SPARK');
  assert.equal(upsells[0].saveAmount, 279000);

  const merged = mergeBundleInCart(cart, upsells[0]);
  assert.deepEqual(merged, [{ sku: 'BND-SPARK', quantity: 1, smmPeriod: 1 }]);
});

test('calculateCartTotals handles DP 50%, SMM upfront lock, and HEMAT10 coupon', () => {
  const boostCart = [{ sku: 'BND-BOOST', quantity: 1, smmPeriod: 1 as const }];
  const dpTotals = calculateCartTotals(boostCart, PRODUCTS, 'HEMAT10', 'dp50');
  assert.equal(dpTotals.subtotal, 989000);
  assert.equal(dpTotals.discountAmount, 98900);
  assert.equal(dpTotals.totalAmount, 890100);
  assert.equal(dpTotals.dpEligible, true);
  assert.equal(dpTotals.amountDueNow, 445050);
  assert.equal(dpTotals.remainingBalance, 445050);

  const smmOnly = [{ sku: 'SMM-GRW', quantity: 1, smmPeriod: 3 as const }];
  const smmTotals = calculateCartTotals(smmOnly, PRODUCTS, null, 'dp50');
  assert.equal(smmTotals.subtotal, 1887000);
  assert.equal(smmTotals.dpEligible, false);
  assert.equal(smmTotals.effectiveScheme, 'full');
  assert.equal(smmTotals.amountDueNow, 1887000);
  assert.equal(smmTotals.remainingBalance, 0);
});

test('validation helpers and safe WhatsApp/tracking URL builders work correctly', () => {
  assert.equal(validateWhatsApp('081234567890'), true);
  assert.equal(validateWhatsApp('+6281234567890'), true);
  assert.equal(validateWhatsApp('12345'), false);

  assert.equal(validateEmail('demo@kopisenja.id'), true);
  assert.equal(validateEmail('not-an-email'), false);

  assert.equal(buildWhatsAppUrl('Halo', ''), '');
  assert.equal(
    buildWhatsAppUrl('Halo Arkavia', '6281122334455'),
    'https://wa.me/6281122334455?text=Halo%20Arkavia'
  );
  assert.equal(
    buildTrackingUrl('ark-20261228-0042', 'https://arkavia.example'),
    'https://arkavia.example/#/track?order=ARK-20261228-0042'
  );

  const code = generateOrderCode(new Date(2026, 11, 28), 42);
  assert.equal(code, 'ARK-20261228-0042');
});

test('verifyOrderLookup matches by email or last 4 digits of WA only', () => {
  assert.ok(verifyOrderLookup(SEED_ORDERS, 'ARK-20261228-0042', 'demo@kopisenja.id'));
  assert.ok(verifyOrderLookup(SEED_ORDERS, 'ark-20261228-0042', '1234'));
  assert.equal(verifyOrderLookup(SEED_ORDERS, 'ARK-20261228-0042', '9999'), null);
  assert.ok(verifyOrderLookup(SEED_ORDERS, 'ARK-20261228-0039', '5678'));
});
