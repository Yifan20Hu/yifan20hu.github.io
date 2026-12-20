// Checks docs/: every page is a view inside index.html, the old page URLs are
// redirects, and the data in data.js is consistent (papers, areas, news, talks).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('docs');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const errors = [];
const index = read('index.html');
const css = read('styles.css');
const { AREAS, PAPERS_DB, FEATURED, NEWS, TALKS, POSTERS } = new Function(`${read('data.js')}; return { AREAS, PAPERS_DB, FEATURED, NEWS, TALKS, POSTERS };`)();

const VIEWS = ['home', 'research', 'publications', 'team', 'teaching', 'course-regression-analysis', 'course-data-mining',
  'course-optimization-for-data-science', 'talks', 'about', 'blog', 'working-with-us'];
const OLD_PAGES = { 'research.html': 'research', 'publications.html': 'publications', 'people.html': 'team',
  'teaching.html': 'teaching', 'course-regression-analysis.html': 'course-regression-analysis',
  'course-data-mining.html': 'course-data-mining', 'course-optimization-for-data-science.html': 'course-optimization-for-data-science',
  'talks.html': 'talks', 'about.html': 'about', 'blog.html': 'blog', 'working-with-us.html': 'working-with-us',
  'service.html': 'awards-services' };
const NOT_IN_RESEARCH = ['carsharing']; // listed on Publications only

// --- Data -------------------------------------------------------------------
const areaIds = AREAS.map((area) => area.id);
const themeOf = new Map();
let researchEntries = 0;
for (const area of AREAS) {
  for (const theme of area.themes) {
    themeOf.set(theme.id, theme);
    for (const id of theme.papers) {
      researchEntries += 1;
      if (!PAPERS_DB[id]) errors.push(`data.js: theme ${theme.id} lists unknown paper ${id}`);
    }
  }
}
const inResearch = new Set(AREAS.flatMap((area) => area.themes.flatMap((theme) => theme.papers)));
for (const [id, p] of Object.entries(PAPERS_DB)) {
  if (!p.title || !p.authors?.length || !p.year || !p.type) errors.push(`data.js: ${id} is missing title, authors, year, or type`);
  if (!/^https:\/\//.test(p.links?.paper || '')) errors.push(`data.js: ${id} needs an https main link`);
  if (!['journal', 'conference', 'chapter', 'preprint'].includes(p.type)) errors.push(`data.js: ${id} has type ${p.type}`);
  if (p.type === 'journal' && !(p.venue && p.volume && p.pages)) errors.push(`data.js: journal paper ${id} needs venue, volume, pages`);
  if (p.type === 'conference' && !p.venue) errors.push(`data.js: conference paper ${id} needs a venue`);
  if (p.theme && !themeOf.get(p.theme)?.papers.includes(id)) errors.push(`data.js: ${id} is not listed under its home theme ${p.theme}`);
  if (!inResearch.has(id) && !NOT_IN_RESEARCH.includes(id)) errors.push(`data.js: ${id} is not in any research theme`);
  if (inResearch.has(id) && !p.theme) errors.push(`data.js: ${id} needs a home theme`);
}
if (PAPERS_DB['avoid-overclaims']?.links.paper !== 'https://opt-eng-ana.github.io/blog/2025/opt-summary/') errors.push('Avoid Overclaims must link to the updated post first');
for (const id of FEATURED) if (!PAPERS_DB[id]?.card) errors.push(`data.js: featured paper ${id} needs a card question`);
for (const item of NEWS) {
  if (!/^\d{4}(-\d{2})?$/.test(item.date)) errors.push(`data.js: news date ${item.date}`);
  if (item.text.includes('!')) errors.push(`data.js: news item ${item.date} has an exclamation mark`);
  for (const topic of item.topics) if (!areaIds.includes(topic)) errors.push(`data.js: news topic ${topic} is not an area`);
  for (const [, , id] of item.text.matchAll(/\[([^\]]+)\]\(([\w-]+)\)/g)) if (!PAPERS_DB[id]) errors.push(`data.js: news links unknown paper ${id}`);
}
for (const talk of TALKS) {
  if (talk.links.paper && !PAPERS_DB[talk.links.paper] && !/^https:/.test(talk.links.paper)) errors.push(`data.js: talk links unknown paper ${talk.links.paper}`);
}
for (let i = 1; i < TALKS.length; i += 1) if (TALKS[i].year > TALKS[i - 1].year) errors.push(`data.js: talks are not newest first at ${TALKS[i].title}`);
for (const poster of POSTERS) if (poster.paper && !PAPERS_DB[poster.paper]) errors.push(`data.js: poster links unknown paper ${poster.paper}`);

// --- index.html ---------------------------------------------------------------
// Ids written in the file, plus those script.js builds from the data.
const staticIds = [...index.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const dupes = [...new Set(staticIds.filter((id, i) => staticIds.indexOf(id) !== i))];
if (dupes.length) errors.push(`index.html: duplicate ids ${dupes.join(', ')}`);
const generated = [
  ...areaIds, ...themeOf.keys(), 'preprints', 'published',
  ...Object.keys(PAPERS_DB).map((id) => `pub-${id}`),
  ...Object.values(PAPERS_DB).map((p) => `${p.type === 'preprint' ? 'preprints' : 'published'}-${p.year}`),
  ...TALKS.map((talk) => `talks-${talk.year}`),
  ...NEWS.map((item) => `news-${item.date.slice(0, 4)}`),
];
for (const id of new Set(generated)) if (staticIds.includes(id)) errors.push(`index.html: id ${id} is also generated by script.js`);
const idSet = new Set([...staticIds, ...generated]);

const views = [...index.matchAll(/<div class="view" id="([^"]+)"/g)].map((m) => m[1]);
if (views.join() !== VIEWS.join()) errors.push(`index.html: views are ${views.join(', ')}`);
for (const view of VIEWS) if (!css.includes(`html[data-view="${view}"] #${view}`)) errors.push(`styles.css: no rule shows #${view}`);

for (const match of index.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const raw = match[1].replaceAll('&amp;', '&');
  if (/^(?:https?:|data:)/.test(raw)) continue;
  if (raw.startsWith('#')) {
    if (!idSet.has(raw.slice(1))) errors.push(`index.html: missing anchor ${raw}`);
    continue;
  }
  const file = raw.split('#')[0].split('?')[0];
  if (file.endsWith('.html')) errors.push(`index.html: links to a separate page ${raw}`);
  else if (!fs.existsSync(path.resolve(root, file))) errors.push(`index.html: missing ${raw}`);
}
for (const match of index.matchAll(/data-papers?(?:-list)?="([^"]+)"/g)) {
  for (const id of match[1].split(' ')) if (!PAPERS_DB[id]) errors.push(`index.html: unknown paper ${id}`);
}

// --- Old URLs redirect to a place that exists ------------------------------------
for (const [file, fallback] of Object.entries(OLD_PAGES)) {
  if (!fs.existsSync(path.join(root, file))) { errors.push(`${file}: missing redirect`); continue; }
  const html = read(file);
  if (!html.includes(`url=index.html#${fallback}"`) || !idSet.has(fallback)) errors.push(`${file}: should redirect to index.html#${fallback}`);
  const map = html.match(/var m=(\{.*?\});/);
  if (!map) { errors.push(`${file}: no anchor map`); continue; }
  for (const target of Object.values(JSON.parse(map[1]))) if (!idSet.has(target)) errors.push(`${file}: redirects to missing #${target}`);
}

// --- Content rules -----------------------------------------------------------------
for (const file of fs.readdirSync(root).filter((f) => /\.(html|js)$/.test(f))) {
  const text = read(file);
  if (text.includes('mailto:') || text.includes('yifan.hu@rutgers.edu')) errors.push(`${file}: raw contact address`);
  if (text.includes('sites.google.com/view/yifan-hu/teaching')) errors.push(`${file}: old Google course link`);
}
const visibleText = index.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
if (/[←→↗]/.test(visibleText)) errors.push('index.html: arrow characters in the text');
if (!index.includes('>About</a>') || !index.includes('Working With Us')) errors.push('index.html: navigation incomplete');
if (index.includes('>Home</a>')) errors.push('index.html: redundant Home navigation');
if (/nth-child\(\d/.test(css)) errors.push('styles.css: layout tied to a fixed number of items (nth-child)');
for (const dead of ['button-primary', 'button-light', 'nav-contact', 'split-section', 'pub-id', 'hero-actions', 'topic-count', 'research-section-count']) {
  if (css.includes(dead)) errors.push(`styles.css: unused rule ${dead}`);
}
// Headings sit on the paper: no tinted blocks behind page heads, section
// heads, area headings or the featured essay.
for (const selector of ['.page-hero', '.section-title', '.research-area > h2', '.featured-essay']) {
  const rule = css.match(new RegExp(`(?:^|\\n)${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`));
  if (!rule) errors.push(`styles.css: no rule for ${selector}`);
  else if (/var\(--(?:tint|accent-soft|surface-2)\)|2px solid var\(--accent\)/.test(rule[1])) errors.push(`styles.css: ${selector} has a tinted block or a thick accent rule`);
}
// The accent marks interaction and the current state only; static dates,
// years, venues, codes and labels stay ink or grey.
for (const selector of ['.dated-label', '.paper-venue .venue', '.news-item time', '.course-code', '.card-topic', '.kicker', '.poster-venue', '.route .route-when', '.person-status']) {
  const rule = css.match(new RegExp(`(?:^|\\n)${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`));
  if (!rule) errors.push(`styles.css: no rule for ${selector}`);
  else if (/color:\s*var\(--accent/.test(rule[1])) errors.push(`styles.css: ${selector} uses the accent colour`);
}

const view = (id) => {
  const start = index.indexOf(`<div class="view" id="${id}"`);
  const next = index.indexOf('<div class="view" id="', start + 1);
  return index.slice(start, next < 0 ? index.indexOf('</main>') : next);
};
const portraits = (view('team').match(/class="person-photo"/g) || []).length;
if (portraits !== 9) errors.push(`Team: expected 9 portraits, found ${portraits}`);

const papers = Object.keys(PAPERS_DB).length;
console.log(`Checked ${views.length} pages, ${Object.keys(OLD_PAGES).length} redirects, ${portraits} portraits, ${papers} papers (${inResearch.size} in ${themeOf.size} research themes, ${researchEntries} entries with cross-listing), ${NEWS.length} news items, ${TALKS.length} talks.`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
