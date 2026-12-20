import assert from 'node:assert/strict';
import test from 'node:test';
import {
  INFRASTRUCTURE_COST_ESTIMATE,
  calculateInitialExchangeCost,
  calculatePayback,
} from '../src/utils/calculations.js';

test('initial exchange cost includes infrastructure only when required', () => {
  assert.equal(calculateInitialExchangeCost(149800, 70000, INFRASTRUCTURE_COST_ESTIMATE), 89800);
  assert.equal(calculateInitialExchangeCost(99990, 70000), 29990);
});

test('payback is unavailable when exchange cost is zero or negative', () => {
  assert.equal(calculatePayback(0, 1000), null);
  assert.equal(calculatePayback(-1000, 1000), null);
  assert.equal(calculatePayback(10000, 0), null);
  assert.equal(calculatePayback(10000, 500), 20);
});
