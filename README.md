# CollabIntakes Help Center

This repository is a self-owned documentation site built with Astro and MDX. It is designed to
feel similar to Mintlify’s frontend model while keeping all content and presentation under your own
control.

## Implementation plan

### In scope

- End-user help documentation only
- Local authoring and preview
- GitHub-based collaboration between two editors
- Static deployment to Cloudflare Pages
- Inline video embeds inside documentation pages

### Architecture

- Framework: Astro
- Content format: MDX files under `src/content/docs/`
- Content typing: Astro content collections in `src/content.config.ts`
- Navigation model: section-based grouping derived from frontmatter
- Deployment model: static build output from `npm run build`

### Why this setup

- MDX keeps the source easy to edit while allowing rich components like callouts and video embeds.
- Astro keeps the site fast and lightweight.
- GitHub review works well because each page is a normal text file.
- Cloudflare Pages can publish the generated static output with minimal setup.

## Content workflow

1. Add or edit a page in `src/content/docs/`.
2. Set frontmatter fields such as `title`, `description`, `section`, and `order`.
3. Write the help content in MDX.
4. Add `<VideoEmbed />` when a walkthrough video exists.
5. Run a local preview.
6. Push to GitHub after review.

## Project structure

```text
src/
  components/docs/     Reusable UI and MDX components
  content/docs/        Documentation source files
  data/navigation.ts   Section labels and descriptions
  layouts/             Site and docs layouts
  lib/docs.ts          Docs helpers for navigation and pagination
  pages/               Landing page and dynamic docs route
```

## Local commands

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Cloudflare deployment later

When you connect this repo to Cloudflare Pages, use:

- Build command: `npm run build`
- Output directory: `dist`
