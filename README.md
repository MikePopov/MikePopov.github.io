# blog

Personal blog. Astro, markdown posts, no client-side framework.
Design: terminal-lab minimalism — one mono font (Fira Code), dark/light
themes, a narrow left-pinned column over a faint grid.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve dist/ locally
```

## Writing a post

Add a markdown file to `src/content/blog/`:

```md
---
title: 'Post title'
description: 'One-line summary shown in the list and RSS.'
date: 2026-07-26
draft: false
---

Body in markdown.
```

The newest non-draft post is automatically highlighted with a frame on the
homepage. `draft: true` hides a post everywhere.

## Deploying

Live at https://mikepopov.github.io/ — every push to `main` triggers the
GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the
site and deploys it to GitHub Pages. If the domain ever changes, update
`site:` in `astro.config.mjs` (used for RSS and canonical URLs).
