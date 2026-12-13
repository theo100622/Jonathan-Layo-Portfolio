(() => {
  'use strict';

  const root = document.documentElement;
  const storage = {
    get(key) {
      try { return localStorage.getItem('rjc-' + key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem('rjc-' + key, value); } catch { /* Preferences are optional. */ }
    }
  };
  const workspace = window.RJC = { storage };

  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#F8FAFC' : '#0F172A';
  }

  apply(storage.get('theme') === 'light' ? 'light' : 'dark');
  workspace.theme = {
    toggle() {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(theme);
      storage.set('theme', theme);
      this.refresh();
    },
    refresh() {
      const isDark = root.dataset.theme === 'dark';
      const next = isDark ? 'Light mode' : 'Dark mode';
      document.querySelectorAll('[data-theme-toggle]').forEach(button => {
        button.setAttribute('aria-label', 'Switch to ' + next.toLowerCase());
        button.replaceChildren(workspace.icon(isDark ? 'sun' : 'moon'));
        if (button.dataset.themeToggle === 'label') button.append(workspace.el('span', {}, next));
      });
    }
  };
})();
