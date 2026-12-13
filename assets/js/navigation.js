(() => {
  'use strict';

  const W = RJC;

  function bindDialog(dialog, onClose) {
    let trigger;
    dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
    let startedOnBackdrop = false;
    const onBackdrop = event => {
      const rect = dialog.getBoundingClientRect();
      return event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom);
    };
    dialog.addEventListener('pointerdown', event => { startedOnBackdrop = onBackdrop(event); });
    dialog.addEventListener('click', event => {
      if (startedOnBackdrop && onBackdrop(event)) dialog.close();
      startedOnBackdrop = false;
    });
    dialog.addEventListener('close', () => {
      onClose?.();
      if (trigger?.isConnected && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
    });
    return element => {
      if (dialog.open) return;
      trigger = element || document.activeElement;
      dialog.showModal();
      const first = dialog.querySelector('[autofocus]');
      if (first) first.focus({ preventScroll: true });
    };
  }

  function navigation() {
    const sidebar = document.getElementById('secondary-sidebar');
    const toggle = document.getElementById('sidebar-toggle');
    const drawer = document.getElementById('navigation-drawer');
    const mobileToggle = document.getElementById('drawer-toggle');
    const small = matchMedia('(max-width: 900px)');
    let collapsed = W.storage.get('sidebar') === 'collapsed';

    function update() {
      document.body.classList.toggle('sidebar-collapsed', collapsed);
      sidebar.inert = small.matches || collapsed;
      const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.replaceChildren(W.icon('panel-left'));
      if (!small.matches && drawer.open) {
        drawer.close();
        toggle.focus({ preventScroll: true });
      }
    }

    document.querySelectorAll('.rail-link').forEach(link => {
      const reset = () => link.classList.remove('tooltip-dismissed');
      link.addEventListener('pointerenter', reset);
      link.addEventListener('focus', reset);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
        document.querySelectorAll('.rail-link:hover, .rail-link:focus-visible')
          .forEach(link => link.classList.add('tooltip-dismissed'));
      }
    });

    toggle.addEventListener('click', () => {
      collapsed = !collapsed;
      W.storage.set('sidebar', collapsed ? 'collapsed' : 'expanded');
      update();
    });

    const openDrawer = bindDialog(drawer, () => mobileToggle.setAttribute('aria-expanded', 'false'));
    mobileToggle.addEventListener('click', () => {
      mobileToggle.setAttribute('aria-expanded', 'true');
      openDrawer(mobileToggle);
    });
    small.addEventListener('change', update);
    update();
    requestAnimationFrame(() => document.body.classList.add('workspace-ready'));

    document.querySelectorAll('[data-theme-toggle]').forEach(button =>
      button.addEventListener('click', () => W.theme.toggle()));
    document.querySelector('.skip-link').addEventListener('click', event => {
      event.preventDefault();
      const main = document.getElementById('workspace-content');
      main.focus();
      main.scrollIntoView({ block: 'start' });
    });
  }

  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(section => {
      if (section.getBoundingClientRect().top >= innerHeight) observer.observe(section);
    });
  }

  Object.assign(W, { bindDialog, navigation, reveal });
})();
