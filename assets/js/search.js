(() => {
  'use strict';

  const W = RJC;
  const { el, icon } = W;
  const titles = new Intl.Collator('en', { sensitivity: 'base' });

  function words(query) {
    return [...new Set(query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean))];
  }

  function matching(value, terms) {
    const text = value.toLocaleLowerCase();
    return terms.every(term => text.includes(term));
  }

  function highlight(value, tokens) {
    const result = document.createDocumentFragment();
    const lower = value.toLocaleLowerCase();
    let index = 0;
    while (index < value.length) {
      const matches = tokens.map(token => ({ length: token.length, at: lower.indexOf(token, index) }))
        .filter(match => match.at >= 0).sort((a, b) => a.at - b.at || b.length - a.length);
      const match = matches[0];
      if (!match) {
        result.append(value.slice(index));
        break;
      }
      result.append(value.slice(index, match.at), el('mark', {}, value.slice(match.at, match.at + match.length)));
      index = match.at + match.length;
    }
    return result;
  }

  function searchIndex() {
    const entries = [];
    for (const key of ['projects', 'reports', 'activities', 'certificates', 'education', 'skills']) {
      const page = W.pages[key];
      W.records(key).forEach(item => {
        const description = [item.level, item.course, item.yearLevel, item.academicYear, item.status, item.subject,
          item.chapter && 'Chapter ' + item.chapter, item.semester, item.category, item.issuer, item.date,
          item.technologies?.join(', '), item.description].filter(Boolean).join(' · ');
        entries.push({
          page: key, title: item.title, description, icon: page.icon,
          href: page.path + (key === 'education' || key === 'skills' ? '#entry-' : '?item=') + encodeURIComponent(item.id)
        });
      });
    }
    for (const [key, page] of Object.entries(W.pages)) {
      if (key !== 'missing') entries.push({ page: 'pages', title: page.label, description: page.description, icon: page.icon, href: page.path });
    }
    return entries;
  }

  function setupSearch() {
    const entries = searchIndex();
    const trigger = document.getElementById('open-search');
    const input = el('input', { type: 'search', id: 'global-query', placeholder: 'Search pages and academic work…',
      autocomplete: 'off', maxlength: '120', autofocus: true, 'aria-label': 'Search the portfolio',
      'aria-describedby': 'search-instructions', 'aria-controls': 'global-results' });
    const resultCount = el('p', { class: 'sr-only', role: 'status' });
    const results = el('div', { id: 'global-results', class: 'search-results' });
    const dialog = el('dialog', { class: 'search-dialog', id: 'portfolio-search', 'aria-labelledby': 'search-title' },
      el('div', { class: 'search-dialog-head' },
        el('h2', { id: 'search-title' }, 'Search portfolio'),
        W.iconButton('Close search', 'x', { 'data-close': '' })),
      el('div', { class: 'search-query' }, icon('search'), input),
      resultCount, results,
      el('p', { id: 'search-instructions', class: 'search-instructions' }, 'Use ↑ and ↓ to move through results, Enter to open, and Esc to close.'));
    document.body.append(dialog);
    trigger.setAttribute('aria-controls', dialog.id);
    const show = W.bindDialog(dialog);

    function draw() {
      const tokens = words(input.value);
      results.replaceChildren();
      if (!tokens.length) {
        resultCount.textContent = '';
        results.append(el('p', { class: 'search-hint' }, 'Try searching for a school, subject, or page name.'));
        return;
      }
      let count = 0;
      for (const group of ['pages', 'education', 'skills', 'projects', 'reports', 'activities', 'certificates']) {
        const matches = entries.filter(entry => entry.page === group &&
          matching([entry.title, entry.description, W.pages[group]?.label].filter(Boolean).join(' '), tokens))
          .sort((a, b) => Number(matching(b.title, tokens)) - Number(matching(a.title, tokens)) || titles.compare(a.title, b.title));
        if (!matches.length) continue;
        count += matches.length;
        results.append(el('section', { class: 'search-group' },
          el('h3', { class: 'eyebrow' }, W.pages[group]?.label || 'Pages'),
          el('ul', {}, matches.map(entry => el('li', {},
            el('a', { class: 'search-result', href: entry.href }, W.iconTile(entry.icon),
              el('span', {}, el('strong', {}, highlight(entry.title, tokens)),
                el('small', {}, highlight(entry.description, tokens))), icon('arrow-up-right')))))));
      }
      resultCount.textContent = count === 1 ? '1 result found.' : count + ' results found.';
      if (!count) results.append(el('p', { class: 'search-hint' }, 'No results found. Try a different search.'));
    }

    function open(from) {
      input.value = '';
      draw();
      show(from);
    }

    input.addEventListener('input', draw);
    trigger.addEventListener('click', () => open(trigger));
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault();
        open(document.activeElement === document.body ? trigger : document.activeElement);
      }
    });
    dialog.addEventListener('keydown', event => {
      const links = Array.from(results.querySelectorAll('a'));
      const index = links.indexOf(document.activeElement);
      if (event.key === 'Enter' && event.target === input && links.length) {
        event.preventDefault();
        links[0].click();
      }
      if (!links.length || !['ArrowDown', 'ArrowUp'].includes(event.key) || (index < 0 && event.target !== input)) return;
      event.preventDefault();
      if (event.key === 'ArrowDown') {
        (links[index + 1] || input).focus();
      } else {
        (index === -1 ? links.at(-1) : links[index - 1] || input).focus();
      }
    });
  }

  Object.assign(W, { words, matching, highlight, setupSearch });
})();
