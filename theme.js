(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('chayishi-theme'); } catch (_) {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  const update = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    button.querySelector('.theme-label').textContent = dark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  button.hidden = false;
  update();
  system.addEventListener('change', update);
  button.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('chayishi-theme', root.dataset.theme); } catch (_) {}
    update();
  });
})();
