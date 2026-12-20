/* ==========================================================================
   Behaviour for index.html. Content comes from data.js (papers, research
   areas, news, talks); this file turns it into Home, Research, Publications,
   Talks, and Team, and adds filters, copy buttons, and page switching.
   ========================================================================== */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ME = 'Yifan Hu';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of [].concat(children)) if (child !== null && child !== undefined && child !== false) node.append(child);
  return node;
}

/* Menu ------------------------------------------------------------------- */
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
if (menuToggle && siteNav) {
  const close = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('open');
  };
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('open', open);
  });
  siteNav.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
}

/* Toast and clipboard ---------------------------------------------------- */
let toastTimer;
function toast(message) {
  let node = document.querySelector('.toast');
  if (!node) {
    node = el('div', { class: 'toast', role: 'status', 'aria-live': 'polite' });
    document.body.append(node);
  }
  node.textContent = message;
  node.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-visible'), 2000);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = el('textarea', { readonly: true, class: 'visually-hidden' });
    area.value = text;
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

// The address is assembled here so it never appears in the page source.
const emailAddress = () => ['yifan', 'hu'].join('.') + '@' + ['rutgers', 'edu'].join('.');

// .js-copy-email copies the address. [data-copy] copies its value, or, for
// data-copy="#id", the paragraphs inside that element.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('.js-copy-email, [data-copy]');
  if (!button) return;
  const source = button.classList.contains('js-copy-email') ? 'email' : button.dataset.copy;
  const text = source === 'email' ? emailAddress()
    : source.startsWith('#') ? [...document.querySelectorAll(`${source} p`)].map((p) => p.textContent.trim()).join('\n\n')
      : source;
  const ok = await copyText(text);
  toast(ok ? (button.dataset.copied || 'Copied to clipboard') : text);
});

/* Papers ----------------------------------------------------------------- */
const THEMES = new Map();
const AREA_OF = new Map();
AREAS.forEach((area) => {
  AREA_OF.set(area.id, area);
  area.themes.forEach((theme) => THEMES.set(theme.id, { ...theme, area }));
});
const paper = (id) => ({ id, ...PAPERS_DB[id] });
const ALL_PAPERS = Object.keys(PAPERS_DB).map(paper);

// Areas a paper is listed under, its home area first.
function areasOf(p) {
  const home = THEMES.get(p.theme)?.area.id;
  const listed = AREAS.filter((area) => area.themes.some((theme) => theme.papers.includes(p.id))).map((area) => area.id);
  return [...new Set([home, ...listed].filter(Boolean))];
}

function venueText(p) {
  switch (p.type) {
    case 'journal': return `${p.venue}, ${p.volume}${p.issue ? `(${p.issue})` : ''}: ${p.pages}, ${p.year}`;
    case 'conference': return `${p.venue} ${p.year}`;
    case 'chapter': return `${p.venue}, ${p.edition}, ${p.year}`;
    default: return `Preprint, ${p.year}`;
  }
}
const venueWithStatus = (p) => (p.status ? `${venueText(p)}. ${p.status}` : venueText(p));

function authorLine(p) {
  const line = el('p', { class: 'paper-authors' });
  p.authors.forEach((name, i) => {
    if (i) line.append(', ');
    line.append(name.replace('*', '') === ME ? el('strong', { text: name }) : name);
  });
  return line;
}

function venueLine(p) {
  return el('p', { class: 'paper-venue' }, [
    el('span', { class: 'venue', text: venueText(p) }),
    p.status ? el('span', { class: 'status', text: p.status }) : null,
  ]);
}

// BibTeX: handwritten entries in data.js win; the rest are built from the data.
const BIB_NAMES = { 'Shyam Sundhar Ramesh': 'Sundhar Ramesh, Shyam', 'Haitham Bou Ammar': 'Bou Ammar, Haitham', 'Zuo-Jun Max Shen': 'Shen, Zuo-Jun Max' };
const BOOKTITLE = {
  NeurIPS: 'Advances in Neural Information Processing Systems',
  ICML: 'International Conference on Machine Learning',
  AISTATS: 'International Conference on Artificial Intelligence and Statistics',
  ICLR: 'International Conference on Learning Representations',
  'ICLR Blogposts': 'ICLR Blogposts',
};
const NEURIPS_VOLUME = { 2020: '33', 2021: '34', 2022: '35', 2023: '36', 2024: '37' };
const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'and', 'in', 'to', 'with', 'via', 'under']);

function bibName(name) {
  const bare = name.replace('*', '').trim();
  if (BIB_NAMES[bare]) return BIB_NAMES[bare];
  const parts = bare.split(' ');
  return `${parts.pop()}, ${parts.join(' ')}`;
}
function bibKey(p) {
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const first = plain(bibName(p.authors[0]).split(',')[0]);
  const word = p.title.split(/[\s:—-]+/).map(plain).find((w) => w && !STOP.has(w)) || 'paper';
  return `${first}${p.year}${word}`;
}
function bibtexFor(p) {
  if (p.bibtex) return p.bibtex;
  const protect = (t) => t
    .replace(/\b([A-Za-z]*[A-Z][a-z]*[A-Z][A-Za-z]*)\b/g, '{$1}')
    .replace(/\b(Markov|Monte-Carlo|Pareto)\b/g, '{$1}');
  const arxivId = (p.links.arxiv || p.links.paper || '').match(/arxiv\.org\/abs\/([\d.]+)/)?.[1];
  const fields = [['title', protect(p.title)], ['author', p.authors.map(bibName).join(' and ')]];
  let type = 'article';
  if (p.type === 'journal') {
    fields.push(['journal', p.venue], ['volume', p.volume], ['number', p.issue], ['pages', p.pages?.replace('–', '--')]);
  } else if (p.type === 'conference') {
    type = 'inproceedings';
    fields.push(['booktitle', BOOKTITLE[p.venue] || p.venue]);
    if (p.venue === 'NeurIPS') fields.push(['volume', NEURIPS_VOLUME[p.year]]);
  } else if (p.type === 'chapter') {
    type = 'incollection';
    fields.push(['booktitle', p.venue], ['edition', p.edition?.replace(/\D/g, '')], ['publisher', p.publisher]);
  } else if (arxivId) {
    fields.push(['journal', `arXiv preprint arXiv:${arxivId}`]);
  } else {
    type = 'misc';
  }
  fields.push(['year', String(p.year)]);
  if (p.doi) fields.push(['doi', p.doi]);
  else if (!(p.type === 'preprint' && arxivId)) fields.push(['url', p.links.paper]);
  const used = fields.filter(([, value]) => value);
  const width = Math.max(...used.map(([key]) => key.length));
  return `@${type}{${bibKey(p)},\n${used.map(([key, value]) => `  ${key.padEnd(width)} = {${value}}`).join(',\n')}\n}`;
}

// Links, then TL;DR and BibTeX toggles. Returns [row, ...panels].
let panelCount = 0;
function paperActions(p, { links = true } = {}) {
  const row = el('div', { class: 'paper-actions' });
  if (links) {
    const L = p.links;
    [[L.paper, p.kind === 'Blog post' ? 'Read the post' : 'Paper'], [L.arxiv, 'arXiv'], [L.iclr, 'ICLR version'],
      [L.slides, 'Slides'], [L.talk, 'Talk'], [L.poster, 'Poster']]
      .forEach(([href, label], i) => { if (href) row.append(el('a', { href, text: label, class: i === 0 ? 'action-primary' : null })); });
  }
  const panels = [];
  const id = `detail-${p.id}-${++panelCount}`;
  const toggle = (label, panel) => {
    const button = el('button', { class: 'detail-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': panel.id, text: label });
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      const holder = button.closest('.paper, .paper-card');
      holder?.classList.toggle('has-open-panel', !!holder.querySelector('.detail-panel:not([hidden])'));
    });
    return button;
  };
  if (p.tldr) {
    const panel = el('div', { class: 'detail-panel', id: `${id}-tldr`, hidden: true }, el('p', { text: p.tldr }));
    row.append(toggle('TL;DR', panel));
    panels.push(panel);
  }
  const bibtex = bibtexFor(p);
  const copy = el('button', { class: 'detail-copy', type: 'button', 'data-copy': bibtex, 'data-copied': 'BibTeX copied', text: 'Copy BibTeX' });
  const bibPanel = el('div', { class: 'detail-panel', id: `${id}-bib`, hidden: true }, [el('pre', { text: bibtex }), copy]);
  row.append(toggle('BibTeX', bibPanel));
  panels.push(bibPanel);
  return [row, ...panels];
}

// One paper as a list item, used by Research and Publications.
function paperEntry(p, { id, crossFrom } = {}) {
  return el('li', { class: 'paper', id }, [
    el('h3', { class: 'paper-title' }, el('a', { href: p.links.paper, text: p.title })),
    authorLine(p),
    venueLine(p),
    crossFrom ? el('p', { class: 'paper-cross', text: `Also listed under ${crossFrom}` }) : null,
    p.note ? el('p', { class: 'paper-note', text: p.note }) : null,
    ...paperActions(p),
  ]);
}

// "[label](paper-id)" in news text becomes a link to the paper.
function richText(text) {
  const p = el('p');
  let last = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\(([\w-]+)\)/g)) {
    p.append(text.slice(last, match.index));
    const target = PAPERS_DB[match[2]];
    p.append(target ? el('a', { href: target.links.paper, text: match[1] }) : match[1]);
    last = match.index + match[0].length;
  }
  p.append(text.slice(last));
  return p;
}

/* Rails: scroll-spy, and links that scroll without adding history -------- */
const spies = [];
function addSpy(nav, line = 0.35) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const spy = () => {
    if (!nav.getClientRects().length) return;
    const y = window.innerHeight * line;
    let current = null;
    for (const link of links) {
      if (link.closest('[hidden]')) continue;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target || !target.getClientRects().length) continue;
      if (current === null || target.getBoundingClientRect().top <= y) current = link;
    }
    links.forEach((link) => { if (link === current) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); });
    // The area (or section) holding the current link is marked as well.
    nav.querySelectorAll('.map-area, .index-section').forEach((group) => group.classList.toggle('is-current', Boolean(current && group.contains(current))));
  };
  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    document.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    history.replaceState(null, '', link.getAttribute('href'));
  });
  spies.push(spy);
  return spy;
}
// A year label turns accent only while it is pinned over its own group.
spies.push(() => {
  const line = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sticky-top')) || 96;
  document.querySelectorAll('.dated-group').forEach((group) => {
    const label = group.querySelector(':scope > .dated-label');
    if (!label) return;
    const box = group.getBoundingClientRect();
    label.classList.toggle('is-current', box.height > 0 && box.top <= line + 1 && box.bottom > line + label.offsetHeight);
  });
});
const runSpies = () => spies.forEach((spy) => spy());
window.addEventListener('scroll', runSpies, { passive: true });
window.addEventListener('resize', runSpies);

function filterButton(label, pressed, onClick, attrs = {}) {
  const button = el('button', { class: 'filter-button', type: 'button', 'aria-pressed': String(pressed), text: label, ...attrs });
  button.addEventListener('click', onClick);
  return button;
}

/* Home: research track and news ----------------------------------------- */
const track = document.getElementById('topic-track');
const timelineBody = document.getElementById('timeline-body');

if (track && timelineBody) {
  const state = { topic: null, kind: 'all' };
  const areaLabel = (id) => AREA_OF.get(id)?.label ?? '';

  const topicList = document.getElementById('topic-list');
  const topicButtons = AREAS.map((area) => {
    const button = filterButton(area.label, false, () => setTopic(state.topic === area.id ? null : area.id), { 'data-topic': area.id });
    button.classList.add('topic-button');
    topicList.append(button);
    return button;
  });

  const cards = FEATURED.map(paper).map((p) => {
    const theme = THEMES.get(p.theme);
    const [actions, ...panels] = paperActions(p, { links: false });
    actions.prepend(el('a', { href: p.links.paper, text: p.kind === 'Blog post' ? 'Read the post' : 'Paper', class: 'action-primary' }));
    const card = el('li', { class: 'paper-card', 'data-areas': areasOf(p).join(' ') }, [
      el('p', { class: 'card-topic', text: `${theme.area.label} · ${theme.label}` }),
      el('h3', {}, el('a', { href: p.links.paper, text: p.title })),
      el('p', { class: 'card-question', text: p.card }),
      el('p', { class: 'card-venue', text: venueWithStatus(p) }),
      actions,
      ...panels,
    ]);
    track.append(card);
    return card;
  });

  const wrap = document.getElementById('track-wrap');
  const bar = document.getElementById('track-progress-bar');
  const stepButtons = document.querySelectorAll('.track-button');
  function updateTrack() {
    const max = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= max - 2;
    const share = track.scrollWidth ? Math.min(track.clientWidth / track.scrollWidth, 1) : 1;
    const position = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = `${share * 100}%`;
    bar.style.marginLeft = `${position * (1 - share) * 100}%`;
    wrap.classList.toggle('at-start', atStart);
    wrap.classList.toggle('at-end', atEnd);
    stepButtons.forEach((button) => { button.disabled = Number(button.dataset.step) < 0 ? atStart : atEnd; });
  }
  stepButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const card = cards.find((item) => !item.hidden);
      const step = card ? card.getBoundingClientRect().width : track.clientWidth * 0.8;
      track.scrollBy({ left: Number(button.dataset.step) * step, behavior: scrollBehavior() });
    });
  });
  track.addEventListener('scroll', updateTrack, { passive: true });
  window.addEventListener('resize', updateTrack);

  // Drag sideways with a mouse; touch screens and trackpads scroll natively.
  let drag = null;
  let suppressClick = false;
  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('button, pre')) return;
    drag = { x: event.clientX, left: track.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 5) {
      drag.moved = true;
      track.classList.add('is-dragging');
    }
    if (drag.moved) track.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    if (drag.moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }
    drag = null;
    track.classList.remove('is-dragging');
  });
  track.addEventListener('click', (event) => { if (suppressClick) { event.preventDefault(); event.stopPropagation(); } }, true);
  track.addEventListener('dragstart', (event) => event.preventDefault());

  // News
  const years = [...new Set(NEWS.map((item) => item.date.slice(0, 4)))];
  const yearNav = document.getElementById('timeline-years');
  const yearLinks = new Map();
  const yearGroups = new Map();
  const newsItems = [];
  for (const year of years) {
    const link = el('a', { href: `#news-${year}`, class: 'year-link', text: year });
    yearNav.append(link);
    yearLinks.set(year, link);
    const list = el('ol', { class: 'news-items dim-list' });
    const group = el('section', { class: 'year-group', id: `news-${year}`, 'aria-label': `News from ${year}` }, [
      el('h3', { class: 'year-heading', text: year }),
      list,
    ]);
    for (const item of NEWS.filter((entry) => entry.date.startsWith(year))) {
      const hasMonth = item.date.length > 4;
      const inOrder = [...item.topics].sort((a, b) => AREAS.findIndex((area) => area.id === a) - AREAS.findIndex((area) => area.id === b));
      const tags = el('div', { class: 'news-tags' }, inOrder.map((id) => {
        const tag = el('button', { class: 'news-tag', type: 'button', 'data-topic': id, 'aria-pressed': 'false', text: areaLabel(id) });
        tag.addEventListener('click', () => setTopic(state.topic === id ? null : id));
        return tag;
      }));
      const li = el('li', { class: 'news-item', 'data-kind': item.kind, 'data-topics': item.topics.join(' ') }, [
        el('time', { datetime: item.date, class: hasMonth ? null : 'no-month', 'aria-label': hasMonth ? null : year, text: hasMonth ? MONTHS[Number(item.date.slice(5, 7)) - 1] : '—' }),
        el('div', {}, [
          richText(item.text),
          // Several papers or talks in one item: one line each.
          item.items ? el('ul', { class: 'news-lines' }, item.items.map((line) => el('li', {}, richText(line)))) : null,
          item.topics.length ? tags : null,
        ]),
      ]);
      list.append(li);
      newsItems.push(li);
    }
    timelineBody.append(group);
    yearGroups.set(year, group);
  }
  const empty = el('p', { class: 'empty-state', hidden: true }, [
    'No news matches these filters. ',
    el('button', { class: 'text-button', type: 'button', text: 'Show all news' }),
  ]);
  empty.querySelector('button').addEventListener('click', () => { state.kind = 'all'; setTopic(null); });
  timelineBody.append(empty);

  const KINDS = [['all', 'All'], ['paper', 'Papers'], ['preprint', 'Preprints'], ['award', 'Awards']];
  const filterGroup = document.getElementById('news-filter');
  const kindButtons = KINDS.map(([id, label]) => {
    const button = filterButton(label, id === 'all', () => { state.kind = id; applyFilters(); }, { 'data-kind': id });
    filterGroup.append(button);
    return button;
  });

  const topicStatus = document.getElementById('topic-status');
  const newsStatus = document.getElementById('news-topic-status');
  const resetButton = document.getElementById('topic-reset');
  resetButton.addEventListener('click', () => setTopic(null));

  function setTopic(topic) {
    state.topic = topic;
    applyFilters();
    // Reset after the cards change, or scroll snapping keeps the old card in view.
    track.scrollTo({ left: 0, behavior: 'instant' });
    updateTrack();
  }

  const spyYears = addSpy(yearNav);

  function applyFilters() {
    const { topic, kind } = state;
    cards.forEach((card) => {
      card.hidden = Boolean(topic) && !card.dataset.areas.split(' ').includes(topic);
    });

    let newsMatches = 0;
    newsItems.forEach((item) => {
      const topicOk = !topic || item.dataset.topics.split(' ').includes(topic);
      const kindOk = kind === 'all' || item.dataset.kind === kind;
      item.hidden = !(topicOk && kindOk);
      if (!item.hidden) newsMatches += 1;
    });
    yearGroups.forEach((group, year) => {
      const visible = [...group.querySelectorAll('.news-item')].some((item) => !item.hidden);
      group.hidden = !visible;
      yearLinks.get(year).hidden = !visible;
    });
    empty.hidden = newsMatches > 0;

    topicButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.topic === topic)));
    document.querySelectorAll('.news-tag').forEach((tag) => tag.setAttribute('aria-pressed', String(tag.dataset.topic === topic)));
    kindButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.kind === kind)));
    resetButton.hidden = !topic;

    topicStatus.textContent = topic ? `Showing ${areaLabel(topic)} in the papers and the news.` : '';
    newsStatus.textContent = topic ? `Showing ${areaLabel(topic)}. ` : '';
    if (topic) {
      const clear = el('button', { class: 'text-button', type: 'button', text: 'Show all topics' });
      clear.addEventListener('click', () => setTopic(null));
      newsStatus.append(clear);
    }
    updateTrack();
    spyYears();
  }

  applyFilters();
}

/* Research: areas, themes, papers ---------------------------------------- */
const researchRoot = document.getElementById('research-areas');
if (researchRoot) {
  const map = el('nav', { class: 'rail-nav research-map', 'aria-label': 'Research areas and themes' });
  const body = el('div', { class: 'rail-body' });
  for (const area of AREAS) {
    map.append(el('div', { class: 'map-area' }, [
      el('a', { class: 'map-area-title', href: `#${area.id}`, text: area.label }),
      el('ul', {}, area.themes.map((theme) => el('li', {}, el('a', { href: `#${theme.id}`, text: theme.label })))),
    ]));
    const section = el('section', { class: 'research-area', id: area.id, 'aria-labelledby': `${area.id}-title` }, [
      el('h2', { id: `${area.id}-title`, text: area.label }),
      el('p', { class: 'area-lead', text: area.lead }),
    ]);
    for (const theme of area.themes) {
      const list = el('ol', { class: 'paper-list' }, theme.papers.map(paper).map((p) => {
        const home = THEMES.get(p.theme)?.area;
        return paperEntry(p, { crossFrom: home && home.id !== area.id ? home.label : null });
      }));
      section.append(el('div', { class: 'research-theme', id: theme.id }, [
        el('div', { class: 'theme-head' }, [el('h3', { text: theme.label }), el('p', { text: theme.blurb })]),
        list,
      ]));
    }
    body.append(section);
  }
  researchRoot.replaceChildren(el('div', { class: 'rail' }, map), body);
  addSpy(map);
}

// Pinned headings on Research: the header's height and each area heading's
// height set where the theme headings pin.
if (researchRoot) {
  const header = document.querySelector('.site-header');
  const setPins = () => {
    if (!researchRoot.getClientRects().length) return;
    researchRoot.style.setProperty('--pin-top', `${Math.round(header.getBoundingClientRect().height) - 1}px`);
    researchRoot.querySelectorAll('.research-area').forEach((section) => {
      const head = section.querySelector(':scope > h2');
      if (head) section.style.setProperty('--area-head-h', `${head.offsetHeight}px`);
    });
  };
  window.addEventListener('resize', setPins);
  setPins();
}

/* Publications: index, filters, search ----------------------------------- */
const pubRoot = document.getElementById('publication-list');
if (pubRoot) {
  const SECTIONS = [
    { id: 'preprints', label: 'Preprints', test: (p) => p.type === 'preprint' },
    { id: 'published', label: 'Published & Accepted', test: (p) => p.type !== 'preprint' },
  ];
  const state = { area: 'all', type: 'all', query: '' };
  const entries = [];
  const groups = [];
  const index = el('nav', { class: 'rail-nav pub-index', 'aria-label': 'Publications by section and year' });
  const body = el('div', { class: 'rail-body' });

  for (const section of SECTIONS) {
    const papers = ALL_PAPERS.filter(section.test).sort((a, b) => b.year - a.year);
    const years = [...new Set(papers.map((p) => p.year))];
    const sectionNode = el('section', { class: 'pub-section', id: section.id, 'aria-labelledby': `${section.id}-title` }, [
      el('div', { class: 'section-title' }, [
        el('h2', { id: `${section.id}-title`, text: section.label }),
        el('span', { class: 'section-range', text: `${years.at(-1)}–${years[0]}` }),
      ]),
    ]);
    const yearLinks = el('ul', { class: 'index-years' });
    const indexSection = el('div', { class: 'index-section' }, [el('a', { class: 'index-title', href: `#${section.id}`, text: section.label }), yearLinks]);
    index.append(indexSection);
    for (const year of years) {
      const list = el('ol', { class: 'paper-list' });
      for (const p of papers.filter((item) => item.year === year)) {
        const item = paperEntry(p, { id: `pub-${p.id}` });
        item.dataset.areas = areasOf(p).join(' ');
        item.dataset.type = p.type;
        item.dataset.search = [p.title, p.authors.join(' '), venueText(p), p.status, p.note].join(' ').toLowerCase();
        list.append(item);
        entries.push(item);
      }
      const group = el('section', { class: 'dated-group', id: `${section.id}-${year}`, 'aria-label': `${section.label}, ${year}` }, [
        el('p', { class: 'dated-label' }, el('time', { datetime: String(year), text: String(year) })),
        list,
      ]);
      const link = el('li', {}, el('a', { href: `#${section.id}-${year}`, text: String(year) }));
      yearLinks.append(link);
      groups.push({ group, link });
      sectionNode.append(group);
    }
    body.append(sectionNode);
    section.node = sectionNode;
    section.indexNode = indexSection;
  }
  const empty = el('p', { class: 'empty-state', hidden: true }, [
    'No papers match. ',
    el('button', { class: 'text-button', type: 'button', text: 'Clear filters' }),
  ]);
  body.append(empty);

  const search = el('input', { class: 'pub-search', type: 'search', id: 'pub-search', placeholder: 'Title, author, venue', 'aria-describedby': 'pub-search-hint', autocomplete: 'off' });
  const status = el('p', { class: 'filter-status', 'aria-live': 'polite' });
  const areaButtons = [['all', 'All areas'], ...AREAS.map((area) => [area.id, area.label])].map(([id, label]) =>
    filterButton(label, id === 'all', () => { state.area = id; apply(); }, { 'data-value': id }));
  const typeButtons = [['all', 'All types'], ['journal', 'Journal'], ['conference', 'Conference'], ['preprint', 'Preprint'], ['chapter', 'Book chapter']].map(([id, label]) =>
    filterButton(label, id === 'all', () => { state.type = id; apply(); }, { 'data-value': id }));

  const rail = el('div', { class: 'rail pub-rail' }, [
    el('div', { class: 'rail-group' }, [
      el('label', { class: 'rail-label', for: 'pub-search', text: 'Search' }),
      search,
      el('p', { class: 'rail-hint', id: 'pub-search-hint', text: 'Press / to search' }),
    ]),
    el('div', { class: 'rail-group' }, [el('p', { class: 'rail-label', text: 'Area' }), el('div', { class: 'filter-group', role: 'group', 'aria-label': 'Filter by research area' }, areaButtons)]),
    el('div', { class: 'rail-group' }, [el('p', { class: 'rail-label', text: 'Type' }), el('div', { class: 'filter-group', role: 'group', 'aria-label': 'Filter by type' }, typeButtons)]),
    status,
    el('div', { class: 'rail-group rail-index' }, [el('p', { class: 'rail-label', text: 'Jump to' }), index]),
  ]);
  pubRoot.replaceChildren(rail, body);
  const spyIndex = addSpy(index);

  function apply() {
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const item of entries) {
      const ok = (state.area === 'all' || item.dataset.areas.split(' ').includes(state.area))
        && (state.type === 'all' || item.dataset.type === state.type)
        && words.every((word) => item.dataset.search.includes(word));
      item.hidden = !ok;
      if (ok) shown += 1;
    }
    for (const { group, link } of groups) {
      const visible = [...group.querySelectorAll('.paper')].some((item) => !item.hidden);
      group.hidden = !visible;
      link.hidden = !visible;
    }
    for (const section of SECTIONS) {
      section.node.hidden = ![...section.node.querySelectorAll('.paper')].some((item) => !item.hidden);
      section.indexNode.hidden = section.node.hidden;
    }
    areaButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.value === state.area)));
    typeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.value === state.type)));
    const filtered = state.area !== 'all' || state.type !== 'all' || words.length;
    status.textContent = filtered ? `Showing ${shown} of ${entries.length} papers.` : `${entries.length} papers.`;
    empty.hidden = shown > 0;
    spyIndex();
  }
  const clear = () => { state.area = 'all'; state.type = 'all'; state.query = ''; search.value = ''; apply(); };
  empty.querySelector('button').addEventListener('click', clear);
  search.addEventListener('input', () => { state.query = search.value; apply(); });
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && search.value) { event.stopPropagation(); search.value = ''; state.query = ''; apply(); }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (document.documentElement.dataset.view !== 'publications') return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    search.focus();
  });
  apply();
}

/* Talks and posters ------------------------------------------------------ */
const talksRoot = document.getElementById('talk-list');
if (talksRoot) {
  const years = [...new Set(TALKS.map((talk) => talk.year))].sort((a, b) => b - a);
  for (const year of years) {
    const list = el('ol', { class: 'talk-items dim-list' }, TALKS.filter((talk) => talk.year === year).map((talk) => {
      const row = el('div', { class: 'paper-actions' });
      const paperLink = talk.links.paper && (PAPERS_DB[talk.links.paper]?.links.paper || talk.links.paper);
      [[talk.links.slides, 'Slides'], [talk.links.recording, 'Recording'], [paperLink, 'Paper']].forEach(([href, label]) => {
        if (href) row.append(el('a', { href, text: label }));
      });
      return el('li', { class: 'talk' }, [
        el('h3', { class: 'paper-title', text: talk.title }),
        el('p', { class: 'paper-venue' }, el('span', { class: 'venue', text: talk.years })),
        el('p', { class: 'paper-note', text: talk.where }),
        row.childElementCount ? row : null,
      ]);
    }));
    talksRoot.append(el('section', { class: 'dated-group', id: `talks-${year}`, 'aria-label': `Talks, ${year}` }, [
      el('p', { class: 'dated-label' }, el('time', { datetime: String(year), text: String(year) })),
      list,
    ]));
  }
  const posters = document.getElementById('poster-list');
  POSTERS.forEach((poster) => {
    posters.append(el('li', {}, [
      el('span', { class: 'poster-title', text: poster.title }),
      poster.paper ? el('span', { class: 'poster-venue', text: venueText(paper(poster.paper)) }) : null,
      el('a', { href: poster.url, text: 'View poster' }),
    ]));
  });
}

/* Team: joint papers from the same paper data ---------------------------- */
document.querySelectorAll('details[data-papers]').forEach((box) => {
  const ids = box.dataset.papers.split(' ').filter((id) => PAPERS_DB[id]);
  box.querySelector('summary').textContent = ids.length === 1 ? 'Joint paper' : `Joint papers (${ids.length})`;
  box.querySelector('ul').replaceChildren(...ids.map(paper).map((p) => el('li', {}, [
    el('a', { href: p.links.paper, text: p.title }),
    el('span', { text: venueWithStatus(p) }),
  ])));
});

// Any list marked data-paper-list="id id" shows those papers ahead of its own items (Blog uses this).
document.querySelectorAll('[data-paper-list]').forEach((list) => {
  list.prepend(...list.dataset.paperList.split(' ').filter((id) => PAPERS_DB[id]).map((id) => paperEntry(paper(id))));
});

/* About and Working With Us rails --------------------------------------- */
document.querySelectorAll('.js-spy').forEach((nav) => addSpy(nav));

/* Pages --------------------------------------------------------------------
   The published site has one page per file (research.html holds only the
   research view). The offline edition puts every view in
   one file; there the address hash picks the page (#research) or a place
   inside one (#hidden-convexity), and Back and Forward return to where the
   reader was on that page. */
const VIEWS = new Map([...document.querySelectorAll('.view')].map((view) => [view.id, view]));
if (VIEWS.size === 1) {
  // Anchors from the earlier version of each page still land in the right place.
  const LEGACY = {
    research: { 'structured-nonconvexity': 'hidden-convexity', 'reinforcement-learning': 'rl', 'reinforcement-learning-title': 'rl',
      'optimization-title': 'optimization', 'landscape-of-rl': 'policy-landscapes', robustness: 'robust-rl', 'causality-title': 'causality',
      'causal-optimization': 'causal-invariance', 'robust-inference': 'group-robustness', 'learning-systems': 'genai',
      'learning-systems-title': 'genai', 'test-time': 'test-time-compute', alignment: 'preference-alignment', distillation: 'on-policy-distillation' },
    publications: { publications: 'published', 'learning-systems': 'pub-price', 'reinforcement-learning': 'pub-robust-mdp',
      optimization: 'pub-multistage-cco', causality: 'pub-causal-invariance' },
  };
  const view = [...VIEWS.values()][0];
  document.querySelector('.skip-link')?.addEventListener('click', (event) => {
    const heading = view.querySelector('h1');
    if (!heading) return;
    event.preventDefault();
    heading.tabIndex = -1;
    heading.focus();
  });
  const land = (behavior) => {
    let id = decodeURIComponent(location.hash.slice(1));
    if (LEGACY[view.id]?.[id]) {
      id = LEGACY[view.id][id];
      history.replaceState(null, '', `#${id}`);
    }
    // Sections drawn from data.js did not exist when the browser first looked for the anchor.
    if (id && id !== view.id) document.getElementById(id)?.scrollIntoView({ block: 'start', behavior });
  };
  window.dispatchEvent(new Event('resize'));
  land('instant');
  window.dispatchEvent(new Event('scroll'));
  window.addEventListener('hashchange', () => land(scrollBehavior()));
} else {
  const root = document.documentElement;
  const views = VIEWS;
  const navLinks = [...document.querySelectorAll('.site-nav a')];
  const saved = new Map();
  let current = null;
  let clicked = false;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function resolve(id) {
    if (!id) return { view: views.get('home') };
    if (views.has(id)) return { view: views.get(id) };
    const node = document.getElementById(id);
    const view = node?.closest('.view');
    return view ? { view, node } : null;
  }

  function show(id, { focus = false, restore = false } = {}) {
    const found = resolve(id) ?? (current ? null : { view: views.get('home') });
    if (!found) return;
    const { view, node } = found;
    const changed = view !== current;
    if (current && changed) saved.set(current.id, window.scrollY);
    current = view;
    root.dataset.view = view.id;
    document.title = view.dataset.title || document.title;
    const section = view.dataset.nav || view.id;
    navLinks.forEach((link) => {
      const on = link.getAttribute('href') === `#${section}`;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    if (changed) window.dispatchEvent(new Event('resize'));
    // A new page starts in place; only moves within one page are animated.
    const behavior = changed ? 'instant' : scrollBehavior();
    if (node) node.scrollIntoView({ block: 'start', behavior });
    else if (changed) window.scrollTo({ top: restore ? saved.get(view.id) || 0 : 0, behavior });
    window.dispatchEvent(new Event('scroll'));
    if (focus && changed) {
      const heading = node ?? view.querySelector('h1');
      if (heading && !heading.hasAttribute('tabindex') && !heading.matches('a, button, input, textarea, select')) heading.tabIndex = -1;
      heading?.focus({ preventScroll: true });
    }
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const hash = link.getAttribute('href');
    if (link.classList.contains('skip-link')) {
      event.preventDefault();
      const heading = current?.querySelector('h1');
      if (heading) { heading.tabIndex = -1; heading.focus(); }
      return;
    }
    if (hash === location.hash || (hash === '#home' && !location.hash)) {
      event.preventDefault();
      if (views.has(hash.slice(1))) window.scrollTo({ top: 0, behavior: scrollBehavior() });
      else document.querySelector(hash)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      return;
    }
    clicked = true;
  });

  window.addEventListener('hashchange', () => {
    show(location.hash.slice(1), { focus: clicked, restore: !clicked });
    clicked = false;
  });

  show(location.hash.slice(1));
}
