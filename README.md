# Yifan Hu · Homepage

This repository contains a static academic website in [`docs/`](docs/). It uses plain HTML, CSS, and a small navigation script, so GitHub Pages can publish it without a build step.

## Preview locally

Run `node preview.js` and open http://127.0.0.1:4173.

## Publish with GitHub Pages

In the repository **Settings → Pages**, choose **Deploy from a branch**, select **master**, and choose **/docs** as the folder. The resulting user site address is https://yifan20hu.github.io/. If Pages is already using `/ (root)`, switch it to `/docs` after reviewing this redesign.

`yifanhu.github.io` is tied to the GitHub username `yifanhu`. A repository named `yifanhu.github.io` under the `Yifan20Hu` account would be a project site at `yifan20hu.github.io/yifanhu.github.io/`, not the shorter user site. The `yifanhu` username is currently registered by a separate GitHub account. If you control that account, publish from its own `yifanhu.github.io` repository; otherwise keep `yifan20hu.github.io` or use a domain you own.

## Updating content

Every page lives in one file, `docs/index.html`. Each page is a `<div class="view">` with its own id, and the menu shows one page at a time: `index.html#research` opens Research, `index.html#robustness` opens Research at that theme. Search the file for the comment above each page, for example `<!-- Research (research.html) -->`.

- Home: `#home` (research cards and news come from the lists at the top of `docs/script.js`)
- Research areas, themes, and papers: `#research`
- Preprints and publications by year: `#publications`
- People, portraits, and shared papers: `#team`, photos in `docs/assets/people/`
- Teaching and the course pages: `#teaching`, `#course-regression-analysis`, `#course-data-mining`, `#course-optimization-for-data-science`
- Talks and slides: `#talks`
- Biography, awards, and service: `#about`
- Blog: `#blog`
- Opportunities and contact: `#working-with-us`
- Shared styles and scripts: `docs/styles.css`, `docs/script.js`

The old page addresses (`research.html`, `people.html`, `service.html`, and so on) are short redirects into `index.html`, so existing links keep working. To add a page, add a view with a new id, add its id to the `html[data-view=...]` rule near the end of `docs/styles.css`, and link to it with `#id`. Run `node validate-site.mjs` before publishing.

The older Academic Pages starter files remain in the repository for now; the `/docs` publishing source keeps them separate from the new site.
