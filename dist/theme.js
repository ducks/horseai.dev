(() => {
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('horseai-theme'); } catch {}
  let manual = saved === 'dark' || saved === 'light';
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    const button = document.querySelector('#theme-toggle');
    if (button) {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
      button.firstElementChild.textContent = theme === 'dark' ? '☼' : '☾';
    }
  }
  apply(manual ? saved : preference.matches ? 'dark' : 'light');
  preference.addEventListener('change', event => {
    if (!manual) apply(event.matches ? 'dark' : 'light');
  });
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme-toggle');
    button.hidden = false;
    apply(document.documentElement.dataset.theme);
    button.addEventListener('click', () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      manual = true;
      apply(theme);
      try { localStorage.setItem('horseai-theme', theme); } catch {}
    });
  });
})();
