// Loaded in <head> before the page is drawn, so a saved dark theme never flashes white.
(() => {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch {}
  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme')) return;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });
})();
