(() => {
  'use strict';

  const W = RJC;
  const config = W.config;
  const page = document.body.dataset.page;
  const groups = [
    { title: 'Workspace', pages: ['overview', 'about', 'education', 'skills'] },
    { title: 'Collections', pages: ['projects', 'reports', 'activities', 'certificates'] },
    { title: 'Professional', pages: ['experience', 'resume', 'contact'] }
  ];

  const pages = {
    overview: { label: 'Overview', path: 'index.html', icon: 'layout-dashboard', category: 'Workspace', description: 'A look at my academic journey, learning experiences, and work.' },
    about: { label: 'About Me', path: 'about.html', icon: 'user-round', category: 'Workspace', description: 'Get to know me and my path as an Information Technology student.' },
    education: { label: 'Education', path: 'education.html', icon: 'graduation-cap', category: 'Workspace', description: 'My educational journey from elementary school to university.' },
    skills: { label: 'Technical Skills', path: 'skills.html', icon: 'code-xml', category: 'Workspace', description: 'The tools and skills I use in my Information Technology studies.' },
    projects: { label: 'Projects', path: 'projects.html', icon: 'folder-code', category: 'Collections', description: 'A collection of my verified projects and their supporting materials.', tone: 'lavender' },
    reports: { label: 'Chapter Reports', path: 'reports.html', icon: 'book-open', category: 'Academic work', description: 'My academic chapter reports, organized by subject and term.', tone: 'blue' },
    activities: { label: 'Activities', path: 'activities.html', icon: 'clipboard-list', category: 'Academic work', description: 'A library for my labs, assignments, exercises, and presentations.', tone: 'teal' },
    certificates: { label: 'Certificates', path: 'certificates.html', icon: 'award', category: 'Recognition', description: 'Certificates I’ve earned through courses, training, and seminars.', tone: 'rose' },
    experience: { label: 'Experience', path: 'experience.html', icon: 'briefcase-business', category: 'Professional', description: 'My academic involvement, training, and professional experience.' },
    resume: { label: 'Resume', path: 'resume.html', icon: 'file-text', category: 'Professional', description: 'My resume, available to view and download as a PDF when added.' },
    contact: { label: 'Contact', heading: 'Let’s Connect.', path: 'contact.html', icon: 'mail', category: 'Professional', description: config.contactMessage },
    missing: { label: 'Page Not Found', path: '404.html', icon: 'file-x', category: 'Workspace', description: 'This workspace page could not be found.' }
  };

  function el(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (value !== undefined && value !== null && value !== false) node.setAttribute(key, value === true ? '' : String(value));
    }
    node.append(...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false));
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [key, value] of Object.entries({
      class: 'icon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      'aria-hidden': 'true', focusable: 'false'
    })) svg.setAttribute(key, value);
    const use = document.createElementNS(svg.namespaceURI, 'use');
    const prefix = document.querySelector('base') ? location.href.split('#')[0] : '';
    use.setAttribute('href', prefix + '#rjc-icon-' + (W.iconNames.includes(name) ? name : 'file'));
    svg.append(use);
    return svg;
  }

  function safeAsset(value, extensions) {
    if (typeof value !== 'string' || !/^assets\/(images|documents)\/ramila\//.test(value)) return '';
    if (/[\\#?%:\x00-\x1f]/.test(value) || value.split('/').some(part => !part || part === '.' || part === '..')) return '';
    return !extensions || extensions.includes(extension(value)) ? value : '';
  }

  function extension(value = '') {
    return value.split('.').at(-1).toLowerCase();
  }

  function safeURL(value) {
    if (typeof value !== 'string') return '';
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch { /* Invalid or unavailable link. */ }
    return '';
  }

  function contactURL(name) {
    const entry = config.contact?.[name];
    if (entry?.approved !== true || typeof entry.value !== 'string') return '';
    if (name === 'email') {
      return /^[a-z0-9.!$&'*+/=_~^{}|-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(entry.value)
        ? 'mailto:' + entry.value.replace(/&/g, '%26') : '';
    }
    const url = safeURL(entry.value);
    if (!url || name !== 'facebook') return url;
    const profile = new URL(url);
    return ['www.facebook.com', 'facebook.com', 'm.facebook.com'].includes(profile.hostname) &&
      ((profile.pathname === '/profile.php' && /^\d+$/.test(profile.searchParams.get('id') || '')) ||
       /^\/[a-z0-9.]+\/?$/i.test(profile.pathname) && !/^\/(share|login|home.php|profile.php|groups|events|watch|reel|marketplace|help|people|privacy|policies|settings|public|search|gaming|stories|notifications|friends|about)\/?$/i.test(profile.pathname) ||
       /^\/people\/[^/]+\/\d+\/?$/.test(profile.pathname)) ? url : '';
  }

  function photo(size, alt) {
    const path = safeAsset(config.profileImage, W.imageTypes);
    const container = el('div', { class: 'portrait portrait--' + size });
    function placeholder() {
      container.classList.add('portrait--empty');
      container.replaceChildren(el('span', { class: 'portrait-mark', 'aria-hidden': 'true' }, icon('user-round')));
      if (size !== 'mini') container.append(el('span', { class: 'portrait-caption' }, 'Portrait unavailable'));
    }
    if (!path) {
      placeholder();
    } else {
      const image = el('img', { src: path, alt, decoding: 'async', loading: size === 'about' ? 'lazy' : undefined });
      image.addEventListener('error', placeholder, { once: true });
      container.append(image);
    }
    return container;
  }

  function action(label, name, opts = {}) {
    const { href, secondary = false, external = false, download = false } = opts;
    return el(href ? 'a' : 'button', {
      class: secondary ? 'button button--secondary' : 'button button--primary',
      href, type: href ? undefined : 'button', download, target: external ? '_blank' : undefined,
      rel: external ? 'noopener noreferrer' : undefined
    }, icon(name), label);
  }

  function iconButton(label, name, attributes = {}) {
    return el('button', { class: 'icon-button', type: 'button', 'aria-label': label, title: label, ...attributes }, icon(name));
  }

  function iconTile(name, tone = 'lavender') {
    return el('span', { class: 'icon-tile', 'data-tone': tone }, icon(name));
  }

  function empty(name, title, description) {
    return el('div', { class: 'empty-state' }, iconTile(name), el('h2', {}, title), el('p', {}, description));
  }

  function navLink(key, compact = false) {
    const entry = pages[key];
    const current = key === page;
    return el('a', {
      class: compact ? 'rail-link' : 'sidebar-link', href: entry.path, title: compact && matchMedia('(max-height: 690px)').matches ? entry.label : undefined,
      'aria-current': current ? 'page' : undefined, 'aria-label': compact ? entry.label : undefined
    }, icon(entry.icon), el('span', compact ? { class: 'rail-tooltip', 'aria-hidden': 'true' } : {}, entry.label));
  }

  function sidebar() {
    const fb = contactURL('facebook');
    return el('div', { class: 'sidebar-inner' },
      el('div', { class: 'sidebar-profile' }, photo('mini', ''),
        el('div', { class: 'sidebar-identity' },
          el('strong', {}, config.name), el('span', {}, config.title),
          el('span', { class: 'sidebar-year' }, 'BSIT · ' + config.yearLevel))),
      el('nav', { class: 'sidebar-nav', 'aria-label': 'Portfolio pages' },
        groups.map(group => el('div', { class: 'nav-group' },
          el('p', { class: 'nav-label' }, group.title),
          el('ul', {}, group.pages.map(key => el('li', {}, navLink(key))))))),
      el('div', { class: 'sidebar-footer' },
        el('button', { class: 'sidebar-link', type: 'button', 'data-theme-toggle': 'label' }),
        fb ? el('a', { class: 'sidebar-link', href: fb, target: '_blank', rel: 'noopener noreferrer' },
          icon('facebook'), 'Facebook', el('span', { class: 'sr-only' }, ' (opens in a new tab)'), icon('arrow-up-right')) :
          el('span', { class: 'sidebar-link sidebar-unavailable', 'aria-disabled': 'true' }, icon('facebook'), 'Facebook', el('span', { class: 'sr-only' }, ' unavailable')),
        el('p', { class: 'copyright' }, '© ' + config.portfolioYear + ' ' + config.name)));
  }

  function header() {
    return el('header', { class: 'topbar' },
      el('div', { class: 'topbar-identity' },
        el('a', { class: 'brand', href: 'index.html' },
          el('span', { class: 'monogram', 'aria-hidden': 'true' }, config.initials),
          el('span', { class: 'brand-copy' }, el('strong', {}, config.brand), el('small', {}, 'Personal Portfolio'))),
        iconButton('Collapse sidebar', 'panel-left', { id: 'sidebar-toggle', 'aria-controls': 'secondary-sidebar', 'aria-expanded': 'true' })),
      el('button', { class: 'header-search', type: 'button', id: 'open-search', 'aria-keyshortcuts': 'Control+K Meta+K', 'aria-haspopup': 'dialog' },
        icon('search'), el('span', { class: 'search-label' }, 'Search portfolio'),
        el('kbd', { 'aria-hidden': 'true' }, /Mac/i.test(navigator.platform) ? '⌘ K' : 'Ctrl K')),
      el('div', { class: 'topbar-actions' },
        iconButton('Switch theme', 'sun', { 'data-theme-toggle': '', id: 'header-theme' }),
        iconButton('Open navigation', 'menu', { id: 'drawer-toggle', 'aria-haspopup': 'dialog', 'aria-controls': 'navigation-drawer', 'aria-expanded': 'false' })));
  }

  function pageHeader(current) {
    const crumbs = el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' },
      el('ol', {},
        el('li', {}, el('a', { href: 'index.html' }, icon('layout-grid'), 'Workspace')),
        el('li', {}, icon('chevron-right'), el('span', { 'aria-current': 'page' }, current.label))));
    return el('div', { class: 'page-head' }, crumbs,
      el('p', { class: 'eyebrow page-category' }, current.category),
      el('h1', {}, current.heading || current.label),
      el('p', { class: 'page-description' }, current.description));
  }

  function mount() {
    const current = pages[page] || pages.missing;
    const dialog = el('dialog', { class: 'drawer', id: 'navigation-drawer', 'aria-labelledby': 'drawer-title' },
      el('div', { class: 'drawer-head' },
        el('p', { id: 'drawer-title' }, 'Navigation'),
        iconButton('Close navigation', 'x', { autofocus: true, 'data-close': '' })),
      sidebar());
    const content = el('div', { class: 'page-body' });
    const main = el('main', { id: 'workspace-content', class: 'main', tabindex: '-1' },
      el('div', { class: 'content-frame' }, pageHeader(current), content));
    document.getElementById('workspace').append(
      header(),
      el('div', { class: 'workspace-grid' },
        el('nav', { class: 'rail', 'aria-label': 'Portfolio shortcuts' }, el('ul', {},
          groups.flatMap(group => group.pages.map((key, index) => el('li', {
            class: index === 0 && group !== groups[0] ? 'rail-break' : undefined
          }, navLink(key, true)))))),
        el('aside', { class: 'sidebar', id: 'secondary-sidebar', 'aria-label': 'Workspace sidebar' }, sidebar()),
        main),
      dialog
    );
    W.theme.refresh();
    return content;
  }

  const imageTypes = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg'];
  const documentTypes = ['pdf', 'docx', 'pptx', ...imageTypes];

  Object.assign(W, { el, icon, page, pages, groups, mount, empty, iconTile, iconButton, action, photo,
    safeAsset, safeURL, extension, contactURL, imageTypes, documentTypes });
})();
