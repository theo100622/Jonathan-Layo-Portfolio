(() => {
  'use strict';

  const W = RJC;
  const { el, icon, config, pages } = W;

  function sectionHeading(id, title, action) {
    return el('div', { class: 'section-heading' },
      el('h2', { id }, title), action);
  }

  function textLink(label, href) {
    return el('a', { class: 'text-link', href }, label, icon('arrow-right'));
  }

  function overview(root) {
    root.append(
      el('section', { class: 'hero', 'aria-labelledby': 'welcome-heading' },
        el('div', { class: 'hero-copy' },
          el('p', { class: 'eyebrow welcome-label' }, el('span', { 'aria-hidden': 'true' }), 'Welcome to my workspace'),
          el('h2', { id: 'welcome-heading' }, 'Hello, I’m ', el('span', {}, config.name + '.')),
          el('p', { class: 'hero-role' }, config.title),
          el('p', { class: 'hero-intro' }, config.introduction),
          el('div', { class: 'action-row' },
            W.action('About Me', 'user-round', { href: 'about.html' }),
            W.action('Explore My Work', 'arrow-up-right', { href: 'projects.html', secondary: true }))),
        W.photo('hero', 'Portrait of ' + config.name)),
      el('dl', { class: 'academic-glance', 'aria-label': 'Academic information' },
        [
          ['Degree program', config.courseShort, 'graduation-cap', 'lavender'],
          ['Year level', config.yearLevel, 'layers', 'blue'],
          ['University campus', config.campusShort, 'school', 'teal']
        ].map(([label, value, name, tone]) => el('div', { class: 'glance-card' },
          el('dt', {}, W.iconTile(name, tone), label), el('dd', {}, value)))),
      el('section', { class: 'overview-section', 'aria-labelledby': 'collections-title', 'data-reveal': '' },
        sectionHeading('collections-title', 'My Collections'),
        el('div', { class: 'quick-grid' }, [
          ['projects', 'Project work and documentation'],
          ['reports', 'Reports organized by subject'],
          ['activities', 'Labs, assignments, and exercises'],
          ['certificates', 'Training and course credentials']
        ].map(([key, description]) => {
          const page = pages[key];
          return el('a', { class: 'quick-card', href: page.path },
            el('span', { class: 'quick-top' }, W.iconTile(page.icon, page.tone), icon('arrow-up-right')),
            el('span', { class: 'quick-title' }, page.label),
            el('span', { class: 'quick-description' }, description));
        }))),
      el('section', { class: 'overview-section', 'aria-labelledby': 'academic-title', 'data-reveal': '' },
        sectionHeading('academic-title', 'Education at a glance', textLink('View education', 'education.html')),
        el('div', { class: 'academic-summary' }, W.iconTile('graduation-cap'),
          el('div', {},
            el('h3', {}, config.university + ' – ' + config.campus),
            el('p', {}, config.course + ' · ' + config.yearLevel)),
          el('span', { class: 'status-pill' }, 'Currently studying')))
    );

    const recent = Object.keys(W.libraries).flatMap(key => W.records(key)
      .filter(item => item.date).map(item => ({ ...item, key })))
      .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
    if (recent.length) root.append(el('section', { class: 'overview-section', 'aria-labelledby': 'recent-title', 'data-reveal': '' },
      sectionHeading('recent-title', 'Recent work'),
      el('ul', { class: 'recent-list' }, recent.map(item =>
        el('li', {}, el('a', { href: pages[item.key].path + '?item=' + encodeURIComponent(item.id) },
          W.iconTile(pages[item.key].icon, pages[item.key].tone), el('span', {}, item.title),
          el('time', { datetime: item.date }, W.formatDate(item.date)), icon('arrow-up-right')))))));
  }

  function about(root) {
    root.append(
      el('section', { class: 'about-intro surface', 'aria-labelledby': 'about-name' },
        W.photo('about', 'Portrait of ' + config.name),
        el('div', {},
          el('h2', { id: 'about-name' }, config.name),
          el('p', { class: 'hero-role' }, config.title),
          el('p', {}, config.introduction))),
      el('div', { class: 'about-grid', 'data-reveal': '' }, [
        ['Academic background', 'graduation-cap', config.course + ' · ' + config.yearLevel, config.university + ' – ' + config.campus],
        ['Personal interests', 'heart', config.interests?.length ? config.interests.join(', ') : 'Personal interests haven’t been added yet.'],
        ['Academic goals', 'target', config.academicGoals || 'Academic goals haven’t been added yet.'],
        ['Career aspirations', 'compass', config.careerAspirations || 'Career aspirations haven’t been added yet.']
      ].map(([heading, name, value, extra]) =>
        el('section', { class: 'info-card surface' }, W.iconTile(name), el('h2', {}, heading),
          el('p', {}, value), extra ? el('p', {}, extra) : null,
          extra ? textLink('View full education timeline', 'education.html') : null))));
  }

  function timeline(root, items, key) {
    const education = key === 'education';
    if (!items.length) {
      root.append(W.empty(pages[key].icon, 'No ' + (education ? 'education entries' : 'experience entries') + ' yet',
        education ? 'Education entries will appear here once added.' : 'Verified training, workshops, and other experience will appear here when available.'));
      return;
    }
    root.append(el('ol', { class: 'timeline', 'aria-label': pages[key].label + ' timeline' }, items.map(item =>
      el('li', {},
        el('article', { class: 'timeline-card surface', id: 'entry-' + item.id, tabindex: '-1' },
          el('div', { class: 'timeline-top' },
            el('p', { class: 'eyebrow' }, item.level || item.category || pages[key].label),
            item.status ? el('span', { class: 'status-pill' }, item.status) : null),
          el('h2', {}, item.title),
          item.course || item.organization ? el('p', {}, item.course || item.organization) : null,
          item.description ? el('p', {}, item.description) : null,
          item.location ? el('p', {}, item.location) : null,
          item.academicYear || item.yearLevel || item.date ? el('p', { class: 'timeline-date' }, icon('calendar-days'),
            item.academicYear || item.yearLevel || W.formatDate(item.date)) : null)))));
  }

  function skills(root) {
    const entries = W.records('skills');
    if (!entries.length) {
      root.append(W.empty('code-xml', 'No skills listed yet', 'Confirmed technical and interpersonal skills will appear here when available.'));
      return;
    }
    const categories = new Map();
    for (const item of entries) {
      const key = item.category || 'Other skills';
      if (!categories.has(key)) categories.set(key, []);
      categories.get(key).push(item);
    }
    for (const [name, items] of categories) {
      root.append(el('section', { class: 'skill-group' }, el('h2', {}, name), el('div', { class: 'about-grid' },
        items.map(item => el('article', { class: 'info-card surface', id: 'entry-' + item.id, tabindex: '-1' },
          W.iconTile('code-xml'), el('h3', {}, item.title), item.description ? el('p', {}, item.description) : null)))));
    }
  }

  function resume(root) {
    const path = W.safeAsset(config.resumeFile, ['pdf']);
    if (!path) {
      root.append(W.empty('file-text', 'Resume unavailable', 'A PDF preview and download will appear here once my resume is ready to share.'));
      return;
    }
    root.append(el('section', { class: 'resume-card surface', 'aria-label': 'Resume document' },
      el('div', { class: 'action-row' },
        W.action('View Resume', 'external-link', { href: path, external: true, secondary: true }),
        W.action('Download Resume', 'download', { href: path, download: true })),
      W.filePreview(path, config.name + '’s resume')));
  }

  function contact(root) {
    const contacts = [['email', 'Email', 'mail'], ['facebook', 'Facebook', 'facebook'],
      ['github', 'GitHub', 'github'], ['linkedin', 'LinkedIn', 'linkedin']];
    const approved = contacts.flatMap(([key, label, name]) => {
      const href = W.contactURL(key);
      if (!href) return [];
      const external = key !== 'email';
      return [el('a', { class: 'contact-card surface', href, target: external ? '_blank' : undefined,
        rel: external ? 'noopener noreferrer' : undefined }, W.iconTile(name), el('strong', {}, label),
      external ? el('span', { class: 'sr-only' }, ' (opens in a new tab)') : null, icon(external ? 'arrow-up-right' : 'arrow-right'))];
    });
    root.append(approved.length ? el('div', { class: 'about-grid' }, approved) :
      W.empty('mail', 'No public contact details yet', 'Approved ways to get in touch will appear here when available.'));
  }

  const render = {
    overview, about, skills, resume, contact,
    education: root => timeline(root, W.records('education'), 'education'),
    experience: root => timeline(root, W.records('experience').sort((a, b) => b.date.localeCompare(a.date)), 'experience'),
    missing: root => {
      const state = W.empty('file-x', 'This link may have moved', 'Return to the overview to find the page you’re looking for.');
      state.append(W.action('Back to Overview', 'arrow-right', { href: 'index.html' }));
      root.append(state);
    }
  };

  function focusDeepLink() {
    if (!['education', 'skills'].includes(W.page) || !location.hash) return;
    const article = document.getElementById(location.hash.slice(1));
    if (article?.matches('main article')) {
      article.focus({ preventScroll: true });
      article.scrollIntoView({ block: 'start' });
    }
  }

  W.mountIcons();
  const root = W.mount();
  W.navigation();
  if (Object.hasOwn(W.libraries, W.page)) W.library(W.page, root);
  else (render[W.page] || render.missing)(root);
  W.setupSearch();
  W.reveal();
  focusDeepLink();
  window.addEventListener('hashchange', focusDeepLink);
})();
