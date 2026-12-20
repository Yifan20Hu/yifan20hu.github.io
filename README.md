# Yifan Hu · Homepage

This repository contains a static academic website in [`docs/`](docs/). It uses plain HTML, CSS, and a small navigation script, so GitHub Pages can publish it without a build step.

## Preview locally

Run `node preview.js` and open http://127.0.0.1:4173.

## Publish with GitHub Pages

In the repository **Settings → Pages**, choose **Deploy from a branch**, select **master**, and choose **/docs** as the folder. The resulting user site address is https://yifan20hu.github.io/. If Pages is already using `/ (root)`, switch it to `/docs` after reviewing this redesign.

`yifanhu.github.io` is tied to the GitHub username `yifanhu`. A repository named `yifanhu.github.io` under the `Yifan20Hu` account would be a project site at `yifan20hu.github.io/yifanhu.github.io/`, not the shorter user site. The `yifanhu` username is currently registered by a separate GitHub account. If you control that account, publish from its own `yifanhu.github.io` repository; otherwise keep `yifan20hu.github.io` or use a domain you own.

## Updating content

Each page is its own HTML file in `docs/`, so search engines can index every page on its own: `index.html` (Home), `research.html`, `publications.html`, `people.html` (Team), `teaching.html`, the three `course-*.html` pages, `talks.html`, `about.html`, `blog.html`, and `working-with-us.html`. Each file has its own title, description and canonical address, and the same header and footer; `docs/sitemap.xml` and `docs/robots.txt` list the pages for search engines. The page content sits in one `<div class="view">` inside `<main>`.

Papers, research areas, news, and talks are kept once, in `docs/data.js`, and Home, Research, Publications, Talks, Team, and Blog are drawn from it:

- `PAPERS_DB`: one entry per paper (title, authors, venue, links, TL;DR, BibTeX). Venues print as `Journal, Vol(No): Pages, Year` for journals and `Venue Year` for conferences.
- `AREAS`: the four research areas, their themes, and which papers each theme shows.
- `FEATURED`: the papers on the Home research track.
- `NEWS`: news items. Write `[label](paper-id)` to link a paper. When an item covers several papers or talks, put the lead sentence in `text` and one line per paper or talk in `items`.
- `TALKS` and `POSTERS`: talks, newest first, and posters.

To add a paper, add it to `PAPERS_DB`, list its id under a theme in `AREAS`, and it appears on Research and Publications with its links and BibTeX.

Page text that is not a list of papers is in each page's file:

- Home: `index.html`
- People and portraits: `people.html`, photos in `docs/assets/people/`. Joint papers come from `data-papers="id id"` on each person.
- Teaching and the course pages: `teaching.html`, `course-regression-analysis.html`, `course-data-mining.html`, `course-optimization-for-data-science.html`
- Biography, awards, and service: `about.html`
- Blog: `blog.html`
- Opportunities and contact: `working-with-us.html`
- Shared styles and scripts: `docs/styles.css`, `docs/script.js`

The page files keep the addresses of the earlier site, and `script.js` sends the old in-page anchors (for example `research.html#reinforcement-learning`) to the new sections. `service.html` redirects to `about.html#awards-services`.

To change the header or footer, change it in every page file: `validate-site.mjs` fails if they differ. To add a page, copy a page file, give it a new view id (and the same id in `<html data-view="...">`), add the id to the `html[data-view=...]` rule near the end of `docs/styles.css`, and add the page to `PAGES` in `validate-site.mjs`, to `docs/sitemap.xml`, and to `FILES` in `scripts/build_offline.py`. Bump the `?v=` on the CSS and JS links in every page when those files change. Run `node validate-site.mjs` before publishing; it checks the data, the ids, the links and anchors between pages, the shared header and footer, and the sitemap.

## Offline edition

`python3 scripts/build_offline.py docs yifan-hu-homepage.html` (needs Pillow) puts every page into one self-contained HTML file that opens without a network connection. In that file the menu switches pages by the address hash (`#research`). It is for sharing and local viewing; the published site uses the separate pages.

The older Academic Pages starter files remain in the repository for now; the `/docs` publishing source keeps them separate from the new site.
