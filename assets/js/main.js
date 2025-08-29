
// Theme toggle with preference persistence
(function () {
  const btn = document.getElementById('themeToggle');
  const key = 'theme';
  const stored = localStorage.getItem(key);

  if (stored) {
    document.body.classList.toggle('theme-light', stored === 'light');
    btn.setAttribute('aria-pressed', stored === 'light' ? 'true' : 'false');
  }

  btn?.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('theme-light');
    localStorage.setItem(key, isLight ? 'light' : 'dark');
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  });

  document.getElementById('year')?.replaceWith((() => {
    const span = document.createElement('span');
    span.id = 'year';
    span.textContent = String(new Date().getFullYear());
    return span;
  })());
})();
