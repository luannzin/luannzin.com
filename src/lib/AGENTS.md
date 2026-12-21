# src/lib

## Purpose

- Shared logic for routes and components: the scene engine, markdown rendering, posts, share images, structured data and constants

## Ownership

- `scene.ts`: seeded scene engine; one seed picks place, time of day, landmark and every shape, and each frame is a colour plus dot size per cell, ordered-dithered; exports `seedFrom`, `createScene`, `renderer`, `viewOf`, `START`, `RADIUS` and the `Place` type; pure, runs on server and client
- `scene-tile.tsx`: `sceneTile(seed)`, a scene's 44px home tile as a PNG through `next/og` (first frame, the landmark crop, 18 dots across at 3x); posts' and Seeded scenes' `tile.png` routes
- `scene-image.ts`: scenes as image files for the GitHub profile, drawn straight into pixels (next/og takes about 5s for thousands of dots): `sceneWide(seed)`, the first frame at 1200x600 as PNG bytes through `node:zlib`, about 0.2s (`/random-scene.png`); `sceneLoop(seed)`, four seconds at 15fps as a looping lossless WebP at 600x300, its first second crossfaded from the second after the end so it wraps, about 3.5s, through `sharp` (imported inside it so the PNG route never loads it); `POOL`, how many loops `scripts/scene-loops.ts` draws
- `die.ts`: the die's geometry (`drawDie`), throws (`throwTo`, `angleAt`) and hop keyframes; pure, shared by `Die` and the Lab
- `dots.ts`: draws a frame on a canvas (WebGL, 2D fallback); client only
- `melt.ts`: WebGL melt between two scenes for the cover die (a plain crossfade under reduced motion); `meltLayer` holds one at a given point for the Lab; client only
- `markdown.ts`: `renderMarkdown(source, locale)` returns `{ html, toc }`; `plainMarkdown(source)` feeds the markdown twins
- `writing.ts`: reads `src/content/writing`, parses frontmatter, falls back to English for a missing translation; `getPosts`, `getPost`, `isTranslated`, `formatDate`; reading time at 220 words a minute
- `og.tsx`: share images through `next/og` (`homeImage`, `postImage`); reads the Inter TTFs and `src/assets/avatar.jpg`
- `json-ld.tsx`: schema.org graph (`home(locale)`: the site, his profile page and Person, the lines as `SoftwareApplication`s by their sites' `<origin>/#app` @ids, GitHub Wrapped 2026, axopromo, echo, better-intl and airtime; `article(post, locale, translated)`: the post, `about` its line's app @id) and `JsonLd`. The Person's `@id` (`https://www.luannzin.com/#person`) is also the author on every line's site (`luannzin/lines`, Sightline's `index.html`); keep it stable
- `site.ts`: `site` origin (the www host), `profiles`, `email` (CV only), `cvPdf` (the CV PDF paths, kept in step with `scripts/cv-pdf.mjs`), shared `openGraph`, `localized` (a path's `/pt` address) and `alternates` (a page's canonical and hreflang), `markdownTwin` (the markdown twins' response)
- `locale.ts`: `changeLocale` server action; choosing Portuguese on a bare address redirects to the same page under `/pt`, and leaving Portuguese there redirects back, both read from the referer
- `pt-redirect.ts`: `wantsPortuguese(cookie, acceptLanguage)`, the proxy's decision; `pt-redirect.check.ts` is its check (`bun src/lib/pt-redirect.check.ts`)
- `theme.ts`: the themes in the dock's order and the `Theme` type; shared by the layout's `ThemeProvider`, the dock and the orb
- `classes.ts`: shared class tokens `enter`, `bezel`, `press`, `underline` (named in `DESIGN.md`)
- `utils.ts` (`cn` re-export), `segmented-control.ts` (ui kit only)

## Local Contracts

- Scenes are deterministic: a seed gives the same scene and frames on server and client; `sceneTile` draws frame `START` and the live tile starts there, so they must match; changing `scene.ts` output repaints every post
- `markdown.ts` output is trusted HTML (posts are repo files) but every interpolated string still goes through `escapeHtml`
- `markdown.ts` owns the fence contract with `src/content` (`flow`, `scenes`, `roll`, `lab`, `line`, code meta, lone images); a new fence needs its HTML block, its `plainMarkdown` text form and, if it mounts client code, an island kind in `@/components/article-islands`; a new `line` piece needs its twin text in `LINE_PIECES` and its component in `@/components/line-pieces`
- `renderMarkdown` runs inside `"use cache"`: it takes the locale and never reads request state
- `writing.ts` frontmatter is flat `key: value` only; posts missing `title` or `date` throw at build
- Share images look like the page at 2.5x: ground `#161616`, Inter 400/500, three ink tiers, no colour and no scene art (user decision); every element with children is flex for Satori; file paths stay literal so the build traces them
- JSON-LD: one Person `@id` on the home graph, referenced by every post; `<` is escaped in the output

## Verification

- `bun run build`
- Preview: compare `/writing/<slug>/tile.png` with the hovered home tile; check `/opengraph-image` and `/writing/<slug>/opengraph-image`

## Child DOX Index

- None
