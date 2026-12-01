# Haider Mushtaq — portfolio

A single-page portfolio styled as an AI lab notebook. Each section is a numbered entry (§00–§05) on a 12-column Swiss grid.

## Edit your content

All personal content lives in **`src/content/profile.ts`**: name, intro, projects, stack, experience, certifications, learning topics and links. You don't need to touch the components.

| What | Field |
| --- | --- |
| Hero sentence (tokenised) | `headline`: use `\|` to mark token boundaries |
| Portrait | put `portrait.jpg` in `public/` and set `photo: "/portrait.jpg"` |
| Résumé | put `resume.pdf` in `public/` and set `links.resume: "/resume.pdf"` |
| SEO / sitemap | set `siteUrl` once you deploy |
| A project's diagram | `pipeline`: short step labels (≤ 16 chars each) |
| A project's demo link | `demo`: shown only when set |

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

The build is fully static (`output: "export"`). Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml` → https://haidermushtaq.github.io

## Structure

```
src/
  content/profile.ts     ← all your data
  content/sections.ts    ← section ids / numbering
  lib/math.ts            ← deterministic hash, toy tokenizer + attention
  components/
    IndexRail            fixed index nav (bottom strip on mobile) + theme toggle
    Hero                 §00 tokenised headline with attention arcs
    Abstract             §01 about, written like a paper abstract
    Experiments          §02 project index → expandable entries with pipeline diagrams
    Pipeline             SVG data-flow diagram generated from `pipeline`
    LatentSpace          §03 tech stack as a 2-D embedding with nearest neighbours
    TrainingLog          §04 certifications, experience, learning + scroll-drawn loss curve
    Query                §05 contact as a prompt (opens mail client) + channels
    Colophon             footer
```
