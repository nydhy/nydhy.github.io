# nydhy.github.io

My personal site. Built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

## Where things live

| To change | Edit |
| --- | --- |
| Name, greeting, "Now" line, links, education | `src/data/site.ts` |
| Intro paragraph | `src/data/intro.md` |
| A job | `src/content/experience/*.md` (one file per role) |
| A project | `src/content/projects/*.md` (one file per project; text below the `---` gets its own page) |
| An AFK note or photo album | `src/content/afk/*.md` (+ photos in `src/assets/afk/`) |
| Colors and fonts | top of `src/styles/global.css` |
| Home page | `src/pages/index.astro` |
| Work page (experience, education) | `src/pages/work.astro` |
| Header, footer, page shell | `src/layouts/Base.astro` |

Files whose names start with `_` are templates and are never published. Copy `src/content/afk/_example.md` to start a note or album.

Each content file has a few fields at the top (between the `---` lines). The allowed fields are listed in `src/content.config.ts`. If a field is missing or a date isn't written as `YYYY-MM`, the build fails and tells you which file to fix.

## Run it locally

Needs Node 22.23 or newer (see `.nvmrc`).

```sh
npm ci --ignore-scripts
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
```

To turn off Astro's anonymous usage stats on your machine: `npx astro telemetry disable`.

## Dependencies

Kept to three, all pinned to exact versions in `package.json` and `package-lock.json`:

- `astro`: the site generator
- `@fontsource/spectral`, `@fontsource/karla`: the two typefaces, served from this site instead of Google

CI installs with `npm ci --ignore-scripts` and runs `npm audit signatures` to check every package's registry signature before building.
