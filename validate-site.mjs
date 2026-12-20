// Checks docs/: every page is a view inside index.html; the old page URLs are redirects.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('docs');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const errors = [];
const index = read('index.html');
const css = read('styles.css');

const VIEWS = ['home', 'research', 'publications', 'team', 'teaching', 'course-regression-analysis', 'course-data-mining',
  'course-optimization-for-data-science', 'talks', 'about', 'blog', 'working-with-us'];
const OLD_PAGES = { 'research.html': 'research', 'publications.html': 'publications', 'people.html': 'team',
  'teaching.html': 'teaching', 'course-regression-analysis.html': 'course-regression-analysis',
  'course-data-mining.html': 'course-data-mining', 'course-optimization-for-data-science.html': 'course-optimization-for-data-science',
  'talks.html': 'talks', 'about.html': 'about', 'blog.html': 'blog', 'working-with-us.html': 'working-with-us',
  'service.html': 'awards-services' };

// Ids are unique, and every page is a view with a rule that shows it.
const ids = [...index.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const idSet = new Set(ids);
const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (dupes.length) errors.push(`index.html: duplicate ids ${dupes.join(', ')}`);
const views = [...index.matchAll(/<div class="view" id="([^"]+)"/g)].map((m) => m[1]);
if (views.join() !== VIEWS.join()) errors.push(`index.html: views are ${views.join(', ')}`);
for (const view of VIEWS) {
  if (!css.includes(`html[data-view="${view}"] #${view}`)) errors.push(`styles.css: no rule shows #${view}`);
}

// Links: local files exist, in-page anchors exist, nothing points at the old pages.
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

// Old URLs redirect to a place that exists.
for (const [file, fallback] of Object.entries(OLD_PAGES)) {
  if (!fs.existsSync(path.join(root, file))) { errors.push(`${file}: missing redirect`); continue; }
  const html = read(file);
  if (!html.includes(`url=index.html#${fallback}"`) || !idSet.has(fallback)) errors.push(`${file}: should redirect to index.html#${fallback}`);
  const map = html.match(/var m=(\{.*?\});/);
  if (!map) { errors.push(`${file}: no anchor map`); continue; }
  for (const target of Object.values(JSON.parse(map[1]))) {
    if (!idSet.has(target)) errors.push(`${file}: redirects to missing #${target}`);
  }
}

// Content rules.
for (const file of fs.readdirSync(root).filter((f) => f.endsWith('.html'))) {
  const html = read(file);
  if (html.includes('mailto:') || html.includes('yifan.hu@rutgers.edu')) errors.push(`${file}: raw contact address`);
  if (html.includes('sites.google.com/view/yifan-hu/teaching')) errors.push(`${file}: old Google course link`);
}
if (!index.includes('>About</a>') || !index.includes('Working With Us')) errors.push('index.html: navigation incomplete');
if (index.includes('>Home</a>')) errors.push('index.html: redundant Home navigation');

const view = (id) => {
  const start = index.indexOf(`<div class="view" id="${id}"`);
  const next = index.indexOf('<div class="view" id="', start + 1);
  return index.slice(start, next < 0 ? index.indexOf('</main>') : next);
};
const portraits = (view('team').match(/class="person-photo"/g) || []).length;
if (portraits !== 9) errors.push(`Team: expected 9 portraits, found ${portraits}`);
const research = view('research');
const entries = (research.match(/class="research-pub-title"/g) || []).length;
if (entries !== 28) errors.push(`Research: expected 28 entries, found ${entries}`);
if (research.includes('Missing publication')) errors.push('Research: unmatched publication key');

console.log(`Checked ${views.length} pages in index.html, ${Object.keys(OLD_PAGES).length} redirects, ${portraits} portraits, and ${entries} research-area entries.`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
