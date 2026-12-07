(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CloudOpsMetrics = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MINUTES_IN_30_DAYS = 43200;

  function summarizeServices(services) {
    if (!Array.isArray(services)) {
      throw new TypeError('services must be an array');
    }
    const total = services.length;
    const healthy = services.filter((s) => s.status === 'healthy').length;
    const degraded = total - healthy;
    return { total, healthy, degraded };
  }

  function calculateMonthlyAvailability(downtimeMinutes) {
    const mins = Number(downtimeMinutes);
    if (!Number.isFinite(mins) || mins < 0 || mins > MINUTES_IN_30_DAYS) {
      throw new RangeError(`Downtime must be between 0 and ${MINUTES_IN_30_DAYS} minutes.`);
    }
    const availability = ((MINUTES_IN_30_DAYS - mins) / MINUTES_IN_30_DAYS) * 100;
    const rounded = Number(availability.toFixed(2));
    let tier = 'Below SLA';
    if (rounded >= 99.99) tier = 'Four Nines+';
    else if (rounded >= 99.9) tier = 'Three Nines+';
    else if (rounded >= 99.0) tier = 'Two Nines+';
    return { availabilityPercent: rounded, tier };
  }

  return { summarizeServices, calculateMonthlyAvailability };
}));
