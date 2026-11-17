// ==========================================================
// Aadhen Productions: main script
// ==========================================================

// Footer year
document.getElementById('yr').textContent = new Date().getFullYear();

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Animated counters. The HTML already holds the final value,
// so nothing shows 0 if JavaScript fails.
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1400;

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => countObserver.observe(el));

// Lead forms.
// TODO: replace the fake success message with a real endpoint
// (Formspree, Google Apps Script, your own backend...).
document.querySelectorAll('.lead-form').forEach((form) => {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    // const data = new FormData(form);
    // fetch('YOUR_ENDPOINT_URL', { method: 'POST', body: data });
    form.querySelector('.form-msg').textContent =
      'Thank you! We will contact you within 24 hours.';
    form.reset();
  });
});

// Mobile menu: toggle + close on link click
const nav = document.getElementById('mainNav');
document.getElementById('menuToggle').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
