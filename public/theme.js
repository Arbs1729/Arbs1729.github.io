(() => {
  if (window.__aryanThemeBooted) return;
  window.__aryanThemeBooted = true;

  const modes = ['dark', 'light'];
  const names = { light: 'Light', dark: 'Dark' };

  let preference = 'dark';
  try {
    const stored = localStorage.getItem('aryan-theme');
    if (modes.includes(stored)) preference = stored;
  } catch {}

  function applyTo(root = document.documentElement) {
    root.dataset.theme = preference;
  }

  function syncButton() {
    const button = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');
    if (!button || !label) return;
    label.textContent = names[preference];
    const next = modes[(modes.indexOf(preference) + 1) % modes.length];
    button.setAttribute('aria-label', `Colour theme: ${preference}. Switch to ${next}.`);
    button.title = `Colour theme: ${preference}. Switch to ${next}.`;
    button.hidden = false;
    if (button.dataset.themeBound !== 'true') {
      button.dataset.themeBound = 'true';
      button.addEventListener('click', () => {
        preference = modes[(modes.indexOf(preference) + 1) % modes.length];
        try { localStorage.setItem('aryan-theme', preference); } catch {}
        apply();
      });
    }
  }

  function apply() {
    applyTo(document.documentElement);
    syncButton();
    document.dispatchEvent(new CustomEvent('aryan:themechange', { detail: { preference } }));
  }

  window.AryanTheme = {
    get: () => preference,
    set: (next, { persist = true } = {}) => {
      if (!modes.includes(next)) return;
      preference = next;
      if (persist) {
        try { localStorage.setItem('aryan-theme', preference); } catch {}
      }
      apply();
    },
  };

  apply();

  document.addEventListener('astro:before-swap', event => {
    if (event.newDocument?.documentElement) applyTo(event.newDocument.documentElement);
  });
  document.addEventListener('astro:after-swap', () => apply());

  window.addEventListener('storage', event => {
    if (event.key === 'aryan-theme' || event.key === null) {
      preference = modes.includes(event.newValue) ? event.newValue : 'dark';
      apply();
    }
  });
})();
