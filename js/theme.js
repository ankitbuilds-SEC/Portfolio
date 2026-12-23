(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch { /* Continue with the system preference when storage is unavailable. */ }
  const systemPrefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
  const setTheme = night => {
    root.classList.toggle('dark-mode', night);
    toggle?.setAttribute('aria-pressed', String(night));
    toggle?.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
    if (themeColor) themeColor.content = night ? '#171d1b' : '#f5f4f0';
    try { localStorage.setItem('portfolio-theme', night ? 'night' : 'day'); } catch { /* Theme remains available for this page view. */ }
  };
  setTheme(saved ? saved === 'night' : systemPrefersDark);
  toggle?.addEventListener('click', () => setTheme(!root.classList.contains('dark-mode')));
})();
