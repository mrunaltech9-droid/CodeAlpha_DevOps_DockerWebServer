'use strict';

(function () {
  const SERVICES = [
    { name: 'Nginx Edge Gateway', region: 'us-east', status: 'healthy', uptime: '99.99%' },
    { name: 'Container Health Probe', region: 'local-docker', status: 'healthy', uptime: '100.00%' },
    { name: 'Auth Token Relay', region: 'eu-west', status: 'healthy', uptime: '99.97%' },
    { name: 'Log Forwarder Daemon', region: 'us-west', status: 'degraded', uptime: '99.42%' },
    { name: 'Metrics Exporter', region: 'ap-south', status: 'healthy', uptime: '99.95%' },
    { name: 'Static Asset Cache', region: 'edge-cdn', status: 'healthy', uptime: '99.99%' }
  ];

  let activeFilter = 'all';

  function renderSummary() {
    const summary = window.CloudOpsMetrics.summarizeServices(SERVICES);
    document.getElementById('metric-total').textContent = String(summary.total);
    document.getElementById('metric-healthy').textContent = String(summary.healthy);
    document.getElementById('metric-degraded').textContent = String(summary.degraded);
  }

  function renderServices() {
    const grid = document.getElementById('service-grid');
    grid.innerHTML = '';

    const items = activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.status === activeFilter);

    items.forEach((svc) => {
      const card = document.createElement('article');
      card.className = 'service-card';

      const top = document.createElement('div');
      top.className = 'service-top';
      const title = document.createElement('strong');
      title.textContent = svc.name;

      const badge = document.createElement('span');
      badge.className = `status-tag ${svc.status}`;
      badge.textContent = svc.status;

      top.append(title, badge);

      const meta = document.createElement('p');
      meta.className = 'service-meta';
      meta.textContent = `Region: ${svc.region} • 30d Uptime: ${svc.uptime}`;

      card.append(top, meta);
      grid.appendChild(card);
    });
  }

  async function runHealthProbe() {
    const badge = document.getElementById('health-status');
    const latencyEl = document.getElementById('metric-latency');
    const start = performance.now();

    try {
      const res = await fetch('/health.json', { cache: 'no-store' });
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      badge.textContent = `Health: ${String(data.status || 'healthy').toUpperCase()}`;
      badge.classList.add('ok');
      latencyEl.textContent = `${elapsed} ms`;
    } catch {
      badge.textContent = 'Health: PROBE FAILED';
      badge.classList.remove('ok');
      latencyEl.textContent = 'N/A';
    }
  }

  document.querySelectorAll('.btn-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.btn-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter || 'all';
      renderServices();
    });
  });

  document.getElementById('probe-btn').addEventListener('click', runHealthProbe);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  });

  document.getElementById('calc-sla-btn').addEventListener('click', () => {
    const input = document.getElementById('downtime-input');
    const output = document.getElementById('sla-result');
    try {
      const result = window.CloudOpsMetrics.calculateMonthlyAvailability(input.value);
      output.textContent = `Monthly Availability: ${result.availabilityPercent}% (Tier: ${result.tier})`;
    } catch (err) {
      output.textContent = err.message;
    }
  });

  renderSummary();
  renderServices();
  runHealthProbe();
})();
