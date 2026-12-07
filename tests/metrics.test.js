'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { summarizeServices, calculateMonthlyAvailability } = require('../src/js/metrics');

describe('CloudOps Status Web Server Client Metrics & Assets', () => {
  it('summarizeServices counts total, healthy, and degraded services accurately', () => {
    const result = summarizeServices([
      { name: 'a', status: 'healthy' },
      { name: 'b', status: 'degraded' },
      { name: 'c', status: 'healthy' }
    ]);
    assert.deepEqual(result, { total: 3, healthy: 2, degraded: 1 });
  });

  it('calculateMonthlyAvailability computes SLA percentages and tiers accurately', () => {
    const fourNines = calculateMonthlyAvailability(0);
    assert.equal(fourNines.availabilityPercent, 100);
    assert.equal(fourNines.tier, 'Four Nines+');

    const threeNines = calculateMonthlyAvailability(15);
    assert.equal(threeNines.availabilityPercent, 99.97);
    assert.equal(threeNines.tier, 'Three Nines+');

    const belowSla = calculateMonthlyAvailability(1000);
    assert.equal(belowSla.tier, 'Below SLA');
  });

  it('calculateMonthlyAvailability throws RangeError on invalid downtime values', () => {
    assert.throws(() => calculateMonthlyAvailability(-1), RangeError);
    assert.throws(() => calculateMonthlyAvailability(50000), RangeError);
    assert.throws(() => calculateMonthlyAvailability('not-a-number'), RangeError);
  });

  it('static HTML references expected CSS, JS, and responsive viewport meta', () => {
    const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
    assert.match(html, /name="viewport"/);
    assert.match(html, /href="css\/styles\.css"/);
    assert.match(html, /src="js\/metrics\.js"/);
    assert.match(html, /src="js\/app\.js"/);
  });
});
