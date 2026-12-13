(() => {
  'use strict';

  const W = RJC;
  const { el } = W;

  function imagePreview(path, alt) {
    const image = el('img', { src: path, alt, loading: 'lazy', decoding: 'async' });
    const frame = el('div', { class: 'image-preview' }, image);
    image.addEventListener('error', () => frame.replaceChildren(el('p', {}, 'This image could not be loaded.')), { once: true });
    return frame;
  }

  function filePreview(path, title) {
    const type = W.extension(path);
    if (W.imageTypes.includes(type)) return imagePreview(path, title);
    if (type === 'pdf' && navigator.pdfViewerEnabled) {
      return el('iframe', { src: path, class: 'pdf-preview', title: 'PDF preview of ' + title });
    }
    return el('div', { class: 'preview-unavailable' }, W.iconTile('file'),
      el('p', {}, 'Download the ' + type.toUpperCase() + ' file to view it.'));
  }

  function setupPreview() {
    const title = el('h2', { id: 'detail-title' });
    const label = el('p', { class: 'eyebrow' });
    const content = el('div', { class: 'detail-content' });
    const dialog = el('dialog', { class: 'detail-dialog', 'aria-labelledby': title.id },
      el('header', { class: 'detail-head' },
        el('div', {}, label, title),
        W.iconButton('Close preview', 'x', { 'data-close': '', autofocus: true })),
      content);
    document.body.append(dialog);

    function updateURL(id) {
      const url = new URL(location.href);
      if (id) url.searchParams.set('item', id);
      else url.searchParams.delete('item');
      try { history.replaceState(history.state, '', url); } catch { /* File URLs may restrict history. */ }
    }

    const show = W.bindDialog(dialog, () => {
      updateURL('');
      content.replaceChildren();
    });

    return (key, item, trigger) => {
      const badge = item.category || W.pages[key].label;
      label.textContent = badge;
      title.textContent = item.title;
      const metadata = [
        ['Issuer', item.issuer], ['Subject', item.subject], ['Chapter', item.chapter],
        ['Academic year', item.academicYear], ['Semester', item.semester],
        ['Date', W.formatDate(item.date)], ['File type', item.fileType]
      ].filter(([, value]) => value);
      const actions = [];
      if (item.file) {
        if (W.imageTypes.includes(W.extension(item.file)) || W.extension(item.file) === 'pdf') {
          actions.push(W.action('Open file', 'external-link', { href: item.file, secondary: true, external: true }));
        }
        actions.push(W.action('Download file', 'download', { href: item.file, download: true }));
      }
      [
        ['Documentation', 'book-open', item.documentation], ['GitHub', 'github', item.github],
        ['Live demonstration', 'external-link', item.live], ['View credential', 'badge-check', item.credential]
      ].forEach(([text, name, href]) => {
        if (href) actions.push(W.action(text, name, { href, secondary: true,
          external: !['docx', 'pptx'].includes(W.extension(href)), download: ['docx', 'pptx'].includes(W.extension(href)) }));
      });

      content.replaceChildren(
        ...(actions.length ? [el('div', { class: 'action-row' }, actions)] : []),
        ...(item.file ? [filePreview(item.file, item.title)] :
          item.thumbnail && !item.screenshots.some(image => image.path === item.thumbnail) ? [imagePreview(item.thumbnail, item.title)] : []),
        ...(item.description ? [el('p', { class: 'detail-description' }, item.description)] : []),
        ...(metadata.length ? [el('dl', { class: 'metadata' }, metadata.map(([name, value]) =>
          el('div', {}, el('dt', {}, name), el('dd', {}, value))))] : []),
        ...(item.technologies.length ? [el('div', { class: 'detail-section' }, el('h3', {}, 'Technologies'),
          el('ul', { class: 'tags' }, item.technologies.map(tech => el('li', {}, tech))))] : []),
        ...(item.screenshots.length ? [el('section', { class: 'detail-section' }, el('h3', {}, 'Screenshots'),
          item.screenshots.map((image, index) => imagePreview(image.path, image.alt || item.title + ' screenshot ' + (index + 1))))] : []));
      content.scrollTop = 0;
      updateURL(item.id);
      show(trigger);
    };
  }

  Object.assign(W, { setupPreview, filePreview });
})();
