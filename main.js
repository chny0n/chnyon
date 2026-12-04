// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Dark mode toggle (remembers choice)
(function () {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem('theme');
    if (saved) root.dataset.theme = saved;
  } catch (e) {}
  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = isDark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });
})();

// Language toggle (EN <-> KO, per visit; page always opens in English)
document.getElementById('langToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.lang === 'ko' ? 'en' : 'ko';
  root.dataset.lang = next;
  root.lang = next;
});

// Email button: copy address to clipboard AND let the mailto link open
// (mailto alone often does nothing when no mail app is set up)
document.querySelectorAll('.email-copy').forEach(a => {
  a.addEventListener('click', async () => {
    const email = a.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (err) {
      const t = document.createElement('textarea');
      t.value = email; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e2) {}
      t.remove();
    }
    a.classList.add('show');
    clearTimeout(a._t);
    a._t = setTimeout(() => a.classList.remove('show'), 1500);
  });
});

// Highlight current section in nav
(function () {
  const links = document.querySelectorAll('.nav a');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => obs.observe(s));
})();

// Top bar: hide when scrolling down, show again when scrolling up
(function () {
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    const delta = y - lastY;
    if (y < 80) {
      bar.classList.remove('is-hidden');           // always visible near the top
    } else if (delta > 6) {
      bar.classList.add('is-hidden');              // scrolling down
    } else if (delta < -6) {
      bar.classList.remove('is-hidden');           // scrolling up
    }
    if (Math.abs(delta) > 6) lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  // keep the bar visible while someone is using it with the keyboard
  bar.addEventListener('focusin', () => bar.classList.remove('is-hidden'));
})();

// Scroll reveal: fade sections in once as they enter the viewport
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('reveal-on');
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        o.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0.05 });
  document.querySelectorAll('main > section').forEach(s => obs.observe(s));
})();

// Block the right-click menu on images
document.addEventListener('contextmenu', (e) => {
  if (e.target.closest('img')) e.preventDefault();
});
