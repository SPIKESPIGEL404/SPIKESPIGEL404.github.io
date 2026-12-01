# kelsenliu.com

Personal site of Kelsen Liu — designer and engineer. Built with [Astro](https://astro.build), output is fully static.

## Run

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

## Structure

```
src/
  data/projects.ts      the six chapters, in order (home list, hover previews, prev/next)
  layouts/Base.astro    head, header (name + agent toggle), raw-markdown agent view
  layouts/Project.astro chapter page: Kandinsky marker, content, prev/next
  pages/                index, about, and one page per chapter
  pagedata/<page>/      each page's content: body.html, style.css, script.js, agent.md
public/
  k.js                  Kandinsky marker (one basic form at a time, morphing)
  r.js                  home background: point, line and plane as a glyph relief, lit from the marker;
                        a wave crosses it when the marker lands on an item, otherwise still
  p.js / p.css          shared chapter-page behaviour and styles
  fig/ img/ thumb/      figures and portfolio sheets
  sheets/               the 10-sheet 16:9 portfolio viewer
  cv/                   CV (PDF)
  index.md, llms.txt    the site for AI agents
```

To reorder or rename chapters, edit `src/data/projects.ts`. To edit a chapter's text, edit `src/pagedata/<slug>/body.html`; press `a` on any page to see what an agent reads (`agent.md`).

## Palette

Five Kandinsky colours and white: black `#111111`, grey `#A9A79F`, red `#E5470A`, blue `#1D4E9E`, yellow `#F2C12E`.

## Deploy

Any static host. Vercel / Netlify / Cloudflare Pages: build command `npm run build`, output directory `dist`.
