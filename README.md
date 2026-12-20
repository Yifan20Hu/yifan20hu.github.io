# Yifan Hu · Homepage

This repository contains a static academic website in [`docs/`](docs/). It uses plain HTML, CSS, and a small navigation script, so GitHub Pages can publish it without a build step.

## Preview locally

Run `node preview.js` and open http://127.0.0.1:4173.

## Publish with GitHub Pages

In the repository **Settings → Pages**, choose **Deploy from a branch**, select **master**, and choose **/docs** as the folder. The resulting user site address is https://yifan20hu.github.io/. If Pages is already using `/ (root)`, switch it to `/docs` after reviewing this redesign.

`yifanhu.github.io` is tied to the GitHub username `yifanhu`. A repository named `yifanhu.github.io` under the `Yifan20Hu` account would be a project site at `yifan20hu.github.io/yifanhu.github.io/`, not the shorter user site. The `yifanhu` username is currently registered by a separate GitHub account. If you control that account, publish from its own `yifanhu.github.io` repository; otherwise keep `yifan20hu.github.io` or use a domain you own.

## Updating content

Every page lives in one file, `docs/index.html`. Each page is a `<div class="view">` with its own id, and the menu shows one page at a time: `index.html#research` opens Research, `index.html#robust-rl` opens Research at that theme. Search the file for the comment above each page, for example `<!-- Research (research.html) -->`.

Papers, research areas, news, and talks are kept once, in `docs/data.js`, and Home, Research, Publications, Talks, Team, and Blog are drawn from it:

- `PAPERS_DB`: one entry per paper (title, authors, venue, links, TL;DR, BibTeX). Venues print as `Journal, Vol(No): Pages, Year` for journals and `Venue Year` for conferences.
- `AREAS`: the four research areas, their themes, and which papers each theme shows.
- `FEATURED`: the papers on the Home research track.
- `NEWS`: news items. Write `[label](paper-id)` to link a paper.
- `TALKS` and `POSTERS`: talks, newest first, and posters.

To add a paper, add it to `PAPERS_DB`, list its id under a theme in `AREAS`, and it appears on Research and Publications with its links and BibTeX.

Page text that is not a list of papers stays in `docs/index.html`:

- Home: `#home`
- People and portraits: `#team`, photos in `docs/assets/people/`. Joint papers come from `data-papers="id id"` on each person.
- Teaching and the course pages: `#teaching`, `#course-regression-analysis`, `#course-data-mining`, `#course-optimization-for-data-science`
- Biography, awards, and service: `#about`
- Blog: `#blog`
- Opportunities and contact: `#working-with-us`
- Shared styles and scripts: `docs/styles.css`, `docs/script.js`

The old page addresses (`research.html`, `people.html`, `service.html`, and so on) are short redirects into `index.html`, so existing links keep working. To add a page, add a view with a new id, add its id to the `html[data-view=...]` rule near the end of `docs/styles.css`, and link to it with `#id`. Run `node validate-site.mjs` before publishing; it checks the data, the ids, and the links.

The older Academic Pages starter files remain in the repository for now; the `/docs` publishing source keeps them separate from the new site.
