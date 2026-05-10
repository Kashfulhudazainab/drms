/* ═══════════════════════════════════════════════
   DRMS – Disaster Relief Management System
   main.js — interactivity & live updates
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? '#ffffff'
            : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));

  /* ── SOS button — simulate dispatch ── */
  const sosBtn = document.querySelector('.sos-btn');
  if (sosBtn) {
    let sending = false;
    sosBtn.addEventListener('click', () => {
      if (sending) return;
      sending = true;
      const original = sosBtn.innerHTML;
      sosBtn.innerHTML = '<i class="ti ti-loader" style="animation:spin .8s linear infinite"></i> Sending…';
      sosBtn.style.background = '#E74C3C';

      setTimeout(() => {
        sosBtn.innerHTML = '<i class="ti ti-check"></i> Alert Sent!';
        sosBtn.style.background = '#16A34A';

        // Add new alert to the list
        addAlert('SOS — GPS location shared', 'now', '#FF6B6B');

        setTimeout(() => {
          sosBtn.innerHTML = original;
          sosBtn.style.background = '#C0392B';
          sending = false;
        }, 3000);
      }, 1800);
    });
  }

  /* ── Spin keyframe for loader ── */
  const style = document.createElement('style');
  style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(style);

  /* ── Live alert counter ── */
  function addAlert(text, time, color) {
    const list  = document.querySelector('.dash-card:first-child');
    if (!list) return;
    const title = list.querySelector('.dash-card-title');

    const item = document.createElement('div');
    item.className = 'alert-item';
    item.style.animation = 'fadeUp .35s ease both';
    item.innerHTML = `
      <span class="alert-dot" style="background:${color}"></span>
      <span class="alert-text">${text}</span>
      <span class="alert-time">${time}</span>
    `;
    title.insertAdjacentElement('afterend', item);

    // Keep max 4 items
    const items = list.querySelectorAll('.alert-item');
    if (items.length > 4) items[items.length - 1].remove();

    // Update metric card
    const metricVal = document.querySelector('.metric-red .metric-val');
    if (metricVal) {
      const current = parseInt(metricVal.textContent) || 24;
      metricVal.textContent = current + 1;
    }
  }

  /* ── Live ping dots — add new one periodically ── */
  const map = document.querySelector('.dash-map');
  const pingColors = ['ping-red', 'ping-orange', 'ping-green'];
  let pingCount = 0;

  function addPingDot() {
    if (!map || pingCount > 8) return;
    const dot   = document.createElement('span');
    const color = pingColors[Math.floor(Math.random() * pingColors.length)];
    dot.className = `ping-dot ${color}`;
    dot.style.top  = Math.floor(Math.random() * 75 + 5) + '%';
    dot.style.left = Math.floor(Math.random() * 80 + 5) + '%';
    map.appendChild(dot);
    pingCount++;

    setTimeout(() => {
      dot.remove();
      pingCount--;
    }, 6000);
  }

  setInterval(addPingDot, 4000);

  /* ── Progress bar animated fill on load ── */
  const fills = document.querySelectorAll('.progress-fill');
  fills.forEach(fill => {
    const target = fill.style.width;
    fill.style.width = '0%';
    setTimeout(() => { fill.style.width = target; }, 400);
  });

  /* ── Metric counter animation ── */
  function animateCount(el, target, suffix = '') {
    const duration = 1200;
    const start    = performance.now();
    const from     = 0;

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = Math.round(from + (target - from) * ease);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const metricsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const metricVals = entry.target.querySelectorAll('.metric-val');
        metricVals.forEach(el => {
          const raw = el.textContent.trim();
          // Only animate plain numbers
          if (/^\d+$/.test(raw)) animateCount(el, parseInt(raw));
        });
        metricsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const metricRow = document.querySelector('.metric-row');
  if (metricRow) metricsObserver.observe(metricRow);

  /* ── Feat card ripple on hover ── */
  document.querySelectorAll('.feat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'all 0.28s ease';
    });
  });

  /* ── Emergency tag selection ── */
  document.querySelectorAll('.tag').forEach(tag => {
    tag.style.cursor = 'pointer';
    tag.addEventListener('click', () => {
      document.querySelectorAll('.tag').forEach(t => {
        t.style.opacity  = '0.45';
        t.style.transform = 'scale(1)';
      });
      tag.style.opacity  = '1';
      tag.style.transform = 'scale(1.08)';
    });
  });

  /* ── Console welcome ── */
  console.log('%cDRMS – Disaster Relief Management System', 'color:#FF9A3C;font-size:16px;font-weight:bold;');
  console.log('%cFrontend Prototype — Technical & Business Writing, IIUI', 'color:#60A5FA;font-size:12px;');

});
