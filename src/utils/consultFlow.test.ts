import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSULT_SERVICES,
  getFlowSteps,
  getQuestionsForService,
  recommendSkuForAnswers,
  resolveServiceOption,
  buildAdaptiveWaMessage,
} from './consultFlow';

test('getFlowSteps skips package step for consultation-only services', () => {
  assert.deepEqual(getFlowSteps('bundling'), ['service', 'needs', 'package', 'brief']);
  assert.deepEqual(getFlowSteps('web'), ['service', 'needs', 'package', 'brief']);
  assert.deepEqual(getFlowSteps('smm'), ['service', 'needs', 'package', 'brief']);
  assert.deepEqual(getFlowSteps('care'), ['service', 'needs', 'brief']);
  assert.deepEqual(getFlowSteps('creative'), ['service', 'needs', 'brief']);
  assert.deepEqual(getFlowSteps('custom'), ['service', 'needs', 'brief']);
});

test('getQuestionsForService adapts questions per selected service', () => {
  const webKeys = getQuestionsForService('web').map((q) => q.key);
  const smmKeys = getQuestionsForService('smm').map((q) => q.key);
  const careKeys = getQuestionsForService('care').map((q) => q.key);
  assert.ok(webKeys.includes('currentAsset'));
  assert.ok(!smmKeys.includes('currentAsset'));
  assert.ok(smmKeys.includes('platform'));
  assert.ok(careKeys.includes('scopeType'));
  assert.equal(CONSULT_SERVICES.length, 6);
});

test('recommendSkuForAnswers selects matching package tier accurately', () => {
  assert.equal(recommendSkuForAnswers('bundling', { goal: 'Baru mulai go-digital' }), 'BND-SPARK');
  assert.equal(recommendSkuForAnswers('bundling', { goal: 'Sudah jalan, ingin rapi' }), 'BND-BOOST');
  assert.equal(recommendSkuForAnswers('bundling', { goal: 'Siap terima order online' }), 'BND-COMM');
  assert.equal(recommendSkuForAnswers('bundling', { goal: 'Scale & kampanye rutin' }), 'BND-SIGN');
  assert.equal(recommendSkuForAnswers('web', { goal: 'Landing page promo' }), 'WEB-MINI');
  assert.equal(recommendSkuForAnswers('web', { goal: 'Toko online dengan keranjang' }), 'WEB-ECOM');
  assert.equal(recommendSkuForAnswers('smm', { platform: 'Instagram saja' }), 'SMM-STR');
  assert.equal(recommendSkuForAnswers('care', { scopeType: 'Cek rutin & backup' }), null);
});

test('resolveServiceOption maps legacy labels cleanly and builds WA message', () => {
  assert.equal(resolveServiceOption('Arkavia Care / Maintenance').id, 'care');
  assert.equal(resolveServiceOption('Creative Design (Add-On)').id, 'creative');
  assert.equal(resolveServiceOption('Social Media Management').id, 'smm');
  assert.equal(resolveServiceOption('Custom Scope').id, 'custom');

  const msg = buildAdaptiveWaMessage('id', {
    serviceLabel: 'Website + Social Media',
    selectedPackageName: 'Arkavia Boost',
    answers: { goal: 'Sudah jalan, ingin rapi' },
    name: 'Budi',
    businessName: 'Kopi Senja',
  });
  assert.ok(msg.includes('Arkavia Boost'));
  assert.ok(msg.includes('Kopi Senja'));
});
