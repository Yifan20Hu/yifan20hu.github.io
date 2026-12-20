// Checks docs/: one HTML file per page (each holds one view, with the same
// header and footer), links and anchors between pages, the sitemap, and the
// data in data.js (papers, areas, news, talks).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('docs');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const errors = [];
const css = read('styles.css');
const { AREAS, PAPERS_DB, FEATURED, NEWS, TALKS, POSTERS } = new Function(`${read('data.js')}; return { AREAS, PAPERS_DB, FEATURED, NEWS, TALKS, POSTERS };`)();

// Page file -> the view it holds. The file names are the URLs of the earlier site.
const PAGES = { 'index.html': 'home', 'research.html': 'research', 'publications.html': 'publications', 'people.html': 'team',
  'teaching.html': 'teaching', 'course-regression-analysis.html': 'course-regression-analysis',
  'course-data-mining.html': 'course-data-mining', 'course-optimization-for-data-science.html': 'course-optimization-for-data-science',
  'talks.html': 'talks', 'about.html': 'about', 'blog.html': 'blog', 'working-with-us.html': 'working-with-us' };
const SITE = 'https://yifan20hu.github.io/';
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
  const lines = [item.text, ...(item.items || [])];
  if (lines.some((line) => line.includes('!'))) errors.push(`data.js: news item ${item.date} has an exclamation mark`);
  for (const topic of item.topics) if (!areaIds.includes(topic)) errors.push(`data.js: news topic ${topic} is not an area`);
  for (const line of lines) for (const [, , id] of line.matchAll(/\[([^\]]+)\]\(([\w-]+)\)/g)) if (!PAPERS_DB[id]) errors.push(`data.js: news links unknown paper ${id}`);
  // Several papers or talks in one item go on separate lines (items), one each.
  if ((item.text.match(/\]\([\w-]+\)/g) || []).length > 1) errors.push(`data.js: news item ${item.date} links several papers in one sentence; put each in items`);
  if (item.items && (item.items.length < 2 || item.items.some((line) => (line.match(/\]\([\w-]+\)/g) || []).length > 1))) errors.push(`data.js: news item ${item.date} needs one paper or talk per line`);
}
for (const talk of TALKS) {
  if (talk.links.paper && !PAPERS_DB[talk.links.paper] && !/^https:/.test(talk.links.paper)) errors.push(`data.js: talk links unknown paper ${talk.links.paper}`);
}
for (let i = 1; i < TALKS.length; i += 1) if (TALKS[i].year > TALKS[i - 1].year) errors.push(`data.js: talks are not newest first at ${TALKS[i].title}`);
for (const poster of POSTERS) if (poster.paper && !PAPERS_DB[poster.paper]) errors.push(`data.js: poster links unknown paper ${poster.paper}`);

// --- Pages -------------------------------------------------------------------------
// Ids script.js builds from the data, by the view that holds them.
const generatedIn = {
  home: NEWS.map((item) => `news-${item.date.slice(0, 4)}`),
  research: [...areaIds, ...themeOf.keys()],
  publications: ['preprints', 'published', ...Object.keys(PAPERS_DB).map((id) => `pub-${id}`),
    ...Object.values(PAPERS_DB).map((p) => `${p.type === 'preprint' ? 'preprints' : 'published'}-${p.year}`)],
  talks: TALKS.map((talk) => `talks-${talk.year}`),
};
const pages = {};
for (const [file, view] of Object.entries(PAGES)) {
  if (!fs.existsSync(path.join(root, file))) { errors.push(`${file}: missing`); continue; }
  const html = read(file);
  const staticIds = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = [...new Set(staticIds.filter((id, i) => staticIds.indexOf(id) !== i))];
  if (dupes.length) errors.push(`${file}: duplicate ids ${dupes.join(', ')}`);
  for (const id of generatedIn[view] || []) if (staticIds.includes(id)) errors.push(`${file}: id ${id} is also generated by script.js`);
  const viewIds = [...html.matchAll(/<div class="view" id="([^"]+)"/g)].map((m) => m[1]);
  if (viewIds.join() !== view) errors.push(`${file}: should hold the ${view} view only, holds ${viewIds.join(', ')}`);
  if (!html.includes(`<html lang="en" data-view="${view}">`)) errors.push(`${file}: <html> needs data-view="${view}"`);
  if (!css.includes(`html[data-view="${view}"] #${view}`)) errors.push(`styles.css: no rule shows #${view}`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
  if (!title || !description) errors.push(`${file}: needs a title and a description`);
  else if (description.length > 170) errors.push(`${file}: description is ${description.length} characters`);
  const url = file === 'index.html' ? SITE : SITE + file;
  if (!html.includes(`<link rel="canonical" href="${url}">`) || !html.includes(`<meta property="og:url" content="${url}">`)) errors.push(`${file}: canonical and og:url should be ${url}`);
  const header = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0] ?? '';
  const footer = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0] ?? '';
  const section = html.match(/<div class="view" id="[^"]+"[^>]*data-nav="([^"]+)"/)?.[1] || view;
  const sectionFile = Object.keys(PAGES).find((f) => PAGES[f] === section);
  const active = [...header.matchAll(/<a class="active" href="([^"]+)" aria-current="page">/g)].map((m) => m[1]);
  const expected = header.includes(`<a href="${sectionFile}">`) || active.length ? [sectionFile] : [];
  if (active.join() !== expected.join() && !(view === 'home' && !active.length)) errors.push(`${file}: navigation marks ${active.join() || 'nothing'} as current`);
  pages[file] = { html, view, title, description, ids: new Set([...staticIds, ...(generatedIn[view] || [])]),
    header: header.replace(' class="active"', '').replace(' aria-current="page"', ''), footer };
}
const first = Object.values(pages)[0];
for (const [file, page] of Object.entries(pages)) {
  if (page.header !== first.header) errors.push(`${file}: header differs from index.html`);
  if (page.footer !== first.footer) errors.push(`${file}: footer differs from index.html`);
}
for (const key of ['title', 'description']) {
  const seen = new Map();
  for (const [file, page] of Object.entries(pages)) {
    if (seen.has(page[key])) errors.push(`${file}: same ${key} as ${seen.get(page[key])}`);
    seen.set(page[key], file);
  }
}
for (const [file, page] of Object.entries(pages)) {
  for (const match of page.html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].replaceAll('&amp;', '&');
    if (/^(?:https?:|data:)/.test(raw)) continue;
    const [target, anchor] = raw.split('#');
    const name = target.split('?')[0];
    if (!name) {
      if (!page.ids.has(anchor)) errors.push(`${file}: missing anchor #${anchor}`);
    } else if (name.endsWith('.html')) {
      if (!pages[name]) errors.push(`${file}: links to ${raw}, which is not a page`);
      else if (anchor && !pages[name].ids.has(anchor)) errors.push(`${file}: missing anchor ${raw}`);
      else if (name === file && anchor) errors.push(`${file}: link ${raw} should be #${anchor}`);
    } else if (!fs.existsSync(path.resolve(root, name))) errors.push(`${file}: missing ${raw}`);
  }
  for (const match of page.html.matchAll(/data-papers?(?:-list)?="([^"]+)"/g)) {
    for (const id of match[1].split(' ')) if (!PAPERS_DB[id]) errors.push(`${file}: unknown paper ${id}`);
  }
  const visibleText = page.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  if (/[←→↗]/.test(visibleText)) errors.push(`${file}: arrow characters in the text`);
}
if (!first.header.includes('>About</a>') || !first.footer.includes('Working With Us')) errors.push('navigation incomplete');
if (first.header.includes('>Home</a>')) errors.push('redundant Home navigation');

// --- Old service page, sitemap, robots ------------------------------------------------
const service = fs.existsSync(path.join(root, 'service.html')) ? read('service.html') : '';
if (!service.includes('url=about.html#awards-services"') || !pages['about.html']?.ids.has('awards-services')) errors.push('service.html: should redirect to about.html#awards-services');
const sitemap = fs.existsSync(path.join(root, 'sitemap.xml')) ? read('sitemap.xml') : '';
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const wanted = Object.keys(PAGES).map((file) => (file === 'index.html' ? SITE : SITE + file));
if (listed.join() !== wanted.join()) errors.push('sitemap.xml: should list every page in order');
if (!fs.existsSync(path.join(root, 'robots.txt')) || !read('robots.txt').includes(`Sitemap: ${SITE}sitemap.xml`)) errors.push('robots.txt: should point to the sitemap');

// --- Content rules -----------------------------------------------------------------
for (const file of fs.readdirSync(root).filter((f) => /\.(html|js)$/.test(f))) {
  const text = read(file);
  if (text.includes('mailto:') || text.includes('yifan.hu@rutgers.edu')) errors.push(`${file}: raw contact address`);
  if (text.includes('sites.google.com/view/yifan-hu/teaching')) errors.push(`${file}: old Google course link`);
}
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
// Burgundy marks key terms (.kw, card topics, kickers, route labels, student
// status), actions and the current state. Dates, years, venues and course
// codes stay ink or grey.
for (const selector of ['.dated-label', '.paper-venue .venue', '.news-item time', '.course-code', '.poster-venue']) {
  const rule = css.match(new RegExp(`(?:^|\\n)${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`));
  if (!rule) errors.push(`styles.css: no rule for ${selector}`);
  else if (/color:\s*var\(--accent/.test(rule[1])) errors.push(`styles.css: ${selector} uses the accent colour`);
}

const portraits = (pages['people.html']?.html.match(/class="person-photo"/g) || []).length;
if (portraits !== 9) errors.push(`Team: expected 9 portraits, found ${portraits}`);

const papers = Object.keys(PAPERS_DB).length;
console.log(`Checked ${Object.keys(pages).length} pages, sitemap and robots.txt, ${portraits} portraits, ${papers} papers (${inResearch.size} in ${themeOf.size} research themes, ${researchEntries} entries with cross-listing), ${NEWS.length} news items, ${TALKS.length} talks.`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
