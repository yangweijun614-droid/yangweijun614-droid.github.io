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
    if (browserTint) {
      browserTint.content = next === 'light' ? '#fbfaf7' : '#121212';
    }
    button?.setAttribute('aria-pressed', String(next === 'light'));
  }

  applyTheme(theme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (button) {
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
    }

    const navToggle = document.querySelector('.nav-toggle');
    const siteNav = document.getElementById('site-nav');
    if (navToggle && siteNav) {
      root.classList.add('js-nav');
      const setNavOpen = (open) => {
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
        siteNav.classList.toggle('is-open', open);
      };

      navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setNavOpen(!isOpen);
      });

      siteNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setNavOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
          setNavOpen(false);
          navToggle.focus();
        }
      });
    }
  });
})();
