(() => {
  const root = document.documentElement;
  const key = 'ethan-portfolio-theme';
  const browserTint = document.querySelector('meta[name="theme-color"]');
  let theme = 'dark';
  try {
    if (localStorage.getItem(key) === 'light') theme = 'light';
  } catch {
    // Some browsers disable storage in private contexts.
  }

  function applyTheme(next, button) {
    theme = next;
    root.dataset.theme = next;
    browserTint.content = next === 'light' ? '#fbfaf7' : '#121212';
    button?.setAttribute('aria-pressed', String(next === 'light'));
  }

  applyTheme(theme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    applyTheme(theme, button);
    button.hidden = false;
    button.addEventListener('click', () => {
      applyTheme(theme === 'dark' ? 'light' : 'dark', button);
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The switch remains usable while this page is open.
      }
    });
  });
})();
