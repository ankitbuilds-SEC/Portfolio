(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let saved = null;
  try { saved = localStorage.getItem('portfolio-theme'); } catch { /* Continue with the system preference when storage is unavailable. */ }
  const setTheme = night => {
    root.classList.toggle('dark-mode', night);
    root.classList.toggle('light-mode', !night);
    toggle?.setAttribute('aria-pressed', String(night));
    toggle?.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
    if (themeColor) themeColor.content = night ? '#101B35' : '#F8FAFC';
    try { localStorage.setItem('portfolio-theme', night ? 'night' : 'day'); } catch { /* Theme remains available for this page view. */ }
  };
  setTheme(saved ? saved === 'night' : true);
  toggle?.addEventListener('click', () => setTheme(!root.classList.contains('dark-mode')));
})();
