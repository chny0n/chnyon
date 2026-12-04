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

// Language toggle (EN <-> KO, remembers choice)
document.getElementById('langToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.lang === 'ko' ? 'en' : 'ko';
  root.dataset.lang = next;
  root.lang = next;
  try { localStorage.setItem('lang', next); } catch (e) {}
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
