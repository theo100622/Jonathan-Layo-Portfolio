(() => {
  'use strict';

  const W = RJC;
  const { el, icon } = W;
  const order = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

  const libraries = {
    projects: { item: 'project', filters: ['category'], message: 'Project summaries, screenshots, and links will appear here when available.' },
    reports: { item: 'chapter report', filters: ['subject', 'chapter', 'academicYear', 'semester', 'fileType'], message: 'Chapter reports will appear here when their files are ready to share.' },
    activities: { item: 'activity', plural: 'activities', filters: ['category', 'subject', 'academicYear', 'semester', 'fileType'], message: 'Labs, assignments, and other academic activities will appear here when available.' },
    certificates: { item: 'certificate', filters: ['category'], message: 'Verified certificates will appear here when they’re ready to share.' }
  };

  const labels = {
    category: 'Category', subject: 'Subject', chapter: 'Chapter', academicYear: 'Academic year',
    semester: 'Semester', fileType: 'File type'
  };
  const textFields = ['description', 'category', 'subject', 'chapter', 'academicYear', 'semester',
    'issuer', 'level', 'course', 'yearLevel', 'status', 'organization', 'location'];
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;

  function present(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function dateValue(value) {
    if (typeof value !== 'string' || !isoDate.test(value)) return '';
    const date = new Date(value + 'T00:00:00Z');
    return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value ? value : '';
  }

  function formatDate(value) {
    return value ? new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(value)) : '';
  }

  function records(key) {
    if (!Array.isArray(W.data[key])) return [];
    const ids = new Set();
    return W.data[key].flatMap(raw => {
      const id = present(raw?.id);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id) || !present(raw.title)) return [];
      ids.add(id);
      const item = { id, title: present(raw.title), date: dateValue(raw.date) };
      for (const field of textFields) item[field] = present(raw[field]);
      if (Number.isSafeInteger(raw.chapter) && raw.chapter > 0) item.chapter = String(raw.chapter);
      item.thumbnail = W.safeAsset(raw.thumbnail, W.imageTypes);
      item.file = W.safeAsset(raw.file, W.documentTypes);
      item.fileType = item.file ? W.extension(item.file).toUpperCase() : '';
      item.technologies = Array.isArray(raw.technologies) ? raw.technologies.map(present).filter(Boolean) : [];
      item.screenshots = Array.isArray(raw.screenshots) ? raw.screenshots.map(image => ({
        path: W.safeAsset(typeof image === 'string' ? image : image?.path, W.imageTypes),
        alt: present(image?.alt)
      })).filter(image => image.path) : [];
      item.documentation = W.safeAsset(raw.documentation, W.documentTypes) || W.safeURL(raw.documentation);
      for (const field of ['github', 'live', 'credential']) item[field] = W.safeURL(raw[field]);
      return [item];
    });
  }

  function card(key, item, open) {
    const page = W.pages[key];
    const thumb = item.thumbnail || (W.imageTypes.includes(W.extension(item.file)) ? item.file : '') || item.screenshots[0]?.path;
    const graphic = el('div', { class: 'item-thumb', 'data-tone': page.tone });
    const graphicFallback = () => graphic.replaceChildren(W.iconTile(page.icon, page.tone));
    if (thumb) {
      const image = el('img', { src: thumb, alt: '', loading: 'lazy', decoding: 'async' });
      image.addEventListener('error', graphicFallback, { once: true });
      graphic.append(image);
    } else {
      graphicFallback();
    }

    const info = [item.issuer, item.subject, item.chapter && 'Chapter ' + item.chapter, formatDate(item.date)].filter(Boolean);
    const titleId = 'item-title-' + item.id;
    const link = el('a', { class: 'item-card', href: page.path + '?item=' + encodeURIComponent(item.id),
      'aria-labelledby': titleId, 'aria-haspopup': 'dialog' },
      graphic,
      el('div', { class: 'item-content' },
        item.category || item.fileType ? el('p', { class: 'item-category' }, item.category || item.fileType) : null,
        el('h3', { id: titleId }, item.title),
        info.length ? el('p', { class: 'item-meta' }, info.join(' · ')) : null,
        item.description ? el('p', { class: 'item-description' }, item.description) : null,
        item.technologies.length ? el('ul', { class: 'tags', 'aria-label': 'Technologies' },
          item.technologies.map(tech => el('li', {}, tech))) : null),
      el('span', { class: 'item-view', 'aria-hidden': 'true' }, 'View', icon('arrow-up-right')));
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(item, link);
    });
    return el('article', {}, link);
  }

  function library(key, root) {
    const options = libraries[key];
    const entries = records(key);
    const page = W.pages[key];
    const plural = options.plural || options.item + 's';
    const grid = el('div', { class: 'item-layout' });
    let view = W.storage.get('collection-view') === 'list' ? 'list' : 'grid';
    const count = el('p', { class: 'item-count', role: 'status' });
    const query = el('input', { id: 'collection-query', type: 'search', placeholder: 'Search ' + plural + '…',
      'aria-label': 'Search ' + plural, autocomplete: 'off', maxlength: '120' });
    const sort = el('select', { id: 'sort-items', 'aria-label': 'Sort ' + plural },
      el('option', { value: 'newest' }, 'Newest first'),
      el('option', { value: 'oldest' }, 'Oldest first'),
      el('option', { value: 'ascending' }, 'Title A–Z'),
      el('option', { value: 'descending' }, 'Title Z–A'));
    const buttons = [
      W.iconButton('Grid view', 'layout-grid', { 'aria-pressed': 'false' }),
      W.iconButton('List view', 'list', { 'aria-pressed': 'false' })
    ];
    const fields = options.filters.map(field => {
      const values = [...new Set(entries.map(item => item[field]).filter(Boolean))].sort(order.compare);
      return [field, el('select', { 'aria-label': labels[field], id: 'filter-' + field },
        el('option', { value: '' }, field === 'category' && key === 'certificates' ? 'All certificates' :
          { category: 'All categories', subject: 'All subjects', chapter: 'All chapters',
            academicYear: 'All academic years', semester: 'All semesters', fileType: 'All file types' }[field]),
        values.map(value => el('option', { value }, field === 'chapter' ? 'Chapter ' + value : value)))];
    });
    const open = W.setupPreview();
    const reset = W.action('Clear filters', 'x', { secondary: true });

    function applyView() {
      grid.dataset.view = view;
      buttons[0].setAttribute('aria-pressed', String(view === 'grid'));
      buttons[1].setAttribute('aria-pressed', String(view === 'list'));
    }

    function draw() {
      const terms = W.words(query.value);
      const matches = entries.filter(item =>
        fields.every(([field, filter]) => !filter.value || item[field] === filter.value) &&
        W.matching([item.title, item.description, item.subject, item.chapter && 'Chapter ' + item.chapter,
          item.category, item.academicYear, item.semester, item.issuer, item.fileType, item.date, ...item.technologies].filter(Boolean).join(' '), terms));
      matches.sort((a, b) => {
        const name = order.compare(a.title, b.title);
        if (sort.value === 'ascending') return name;
        if (sort.value === 'descending') return -name;
        if (a.date && b.date) return (sort.value === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)) || name;
        return Number(Boolean(b.date)) - Number(Boolean(a.date)) || name;
      });
      count.textContent = matches.length === entries.length
        ? entries.length + ' ' + (entries.length === 1 ? options.item : plural)
        : matches.length + ' of ' + entries.length + ' ' + (entries.length === 1 ? options.item : plural);
      grid.replaceChildren(...matches.map(item => card(key, item, (record, trigger) => open(key, record, trigger))));
      if (!matches.length) {
        const hasQuery = Boolean(terms.length || fields.some(([, field]) => field.value));
        const state = hasQuery
          ? W.empty('search', 'No matching ' + plural, 'Try a different search or clear the filters.')
          : W.empty(page.icon, 'No ' + plural + ' yet', options.message);
        if (hasQuery) state.append(reset);
        grid.append(state);
      }
    }

    reset.addEventListener('click', () => {
      query.value = '';
      fields.forEach(([, filter]) => { filter.value = ''; });
      query.focus();
      draw();
    });
    query.addEventListener('input', draw);
    sort.addEventListener('change', draw);
    fields.forEach(([, filter]) => filter.addEventListener('change', draw));
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      view = index === 0 ? 'grid' : 'list';
      W.storage.set('collection-view', view);
      applyView();
    }));

    const controls = el('div', { class: 'collection-controls' },
      el('div', { class: 'collection-search' }, icon('search'), query),
      el('div', { class: 'collection-sort' }, icon('list-filter'), sort),
      el('div', { class: 'view-control', role: 'group', 'aria-label': 'Collection view' }, buttons));
    root.append(el('section', { 'aria-label': page.label + ' library', class: 'collection' },
      controls,
      el('div', { class: 'collection-filters', role: 'group', 'aria-label': 'Filter ' + plural }, fields.map(([, field]) => field)),
      count, grid));
    applyView();
    draw();

    const id = new URL(location.href).searchParams.get('item');
    if (!id) return;
    const selected = entries.find(item => item.id === id);
    if (selected) open(key, selected, grid.querySelector('a[href$="?item=' + selected.id + '"]') || query);
    else count.textContent += ' · The requested item is unavailable.';
  }

  Object.assign(W, { libraries, library, records, formatDate });
})();
