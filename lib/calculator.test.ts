import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CALCULATOR_BOUNDS,
  calculateMissedRevenue,
  formatCustomers,
  formatZar,
} from './calculator';

test('default inputs return exact baseline figures (R135,000/yr, R11,250/mo, 4.5 customers)', () => {
  const result = calculateMissedRevenue({
    customerValue: CALCULATOR_BOUNDS.customerValue.defaultValue,
    monthlyLeads: CALCULATOR_BOUNDS.monthlyLeads.defaultValue,
    closeRatePercent: CALCULATOR_BOUNDS.closeRatePercent.defaultValue,
  });

  assert.equal(result.monthlyNewCustomers, 4.5);
  assert.equal(result.monthlyRevenue, 11250);
  assert.equal(result.annualRevenue, 135000);
  assert.equal(formatZar(result.annualRevenue), 'R135,000');
  assert.equal(formatZar(result.monthlyRevenue), 'R11,250');
  assert.equal(formatCustomers(result.monthlyNewCustomers), '4.5');
});

test('doubling customer value doubles monthly and annual revenue', () => {
  const result = calculateMissedRevenue({
    customerValue: 5000,
    monthlyLeads: 30,
    closeRatePercent: 15,
  });

  assert.equal(result.monthlyRevenue, 22500);
  assert.equal(result.annualRevenue, 270000);
  assert.equal(formatZar(result.annualRevenue), 'R270,000');
});

test('values outside min/max bounds are clamped cleanly', () => {
  const low = calculateMissedRevenue({
    customerValue: 10,
    monthlyLeads: 0,
    closeRatePercent: -5,
  });
  assert.equal(low.customerValue, 250);
  assert.equal(low.monthlyLeads, 5);
  assert.equal(low.closeRatePercent, 1);

  const high = calculateMissedRevenue({
    customerValue: 999999,
    monthlyLeads: 500,
    closeRatePercent: 120,
  });
  assert.equal(high.customerValue, 20000);
  assert.equal(high.monthlyLeads, 100);
  assert.equal(high.closeRatePercent, 50);
  assert.equal(high.annualRevenue, 20000 * 100 * 0.5 * 12);
});

test('non-finite inputs fall back safely to minimums', () => {
  const result = calculateMissedRevenue({
    customerValue: Number.NaN,
    monthlyLeads: Number.POSITIVE_INFINITY,
    closeRatePercent: Number.NaN,
  });
  assert.equal(Number.isFinite(result.annualRevenue), true);
  assert.equal(result.customerValue, 250);
});
