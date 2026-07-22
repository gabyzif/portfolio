# Plan: Build Gaby Zifferman Portfolio

> Status: done
> Planned by: GPT-5 Codex on 2026-07-22
> Source prompt: Build a portfolio from scratch for Gaby Zifferman, inspired by `https://craft.wild.as/` and the supplied mockup. Use HTML/JS/CSS via the existing Next/Vinext starter. Projects, copy, links, and media should be configurable from JSON. Include a numbered project grid and a separate About page. Projects: Concepts IA, Horizontal Media Rail, Jobs Agent Admin, Salsa ARG, and Monogram Challenge.

## Objective
Replace the starter skeleton with a polished, JSON-driven, two-route portfolio for Gaby Zifferman: a work grid homepage and a separate About page.

## Decisions made (do not re-litigate)
- Use the existing Next/Vinext starter in `/Users/gabrielazifferman/Documents/portfolio`; do not replace the project structure.
- Keep content in `app/data/portfolio.json`; import it directly because `tsconfig.json` already has `resolveJsonModule: true`.
- Use `app/page.tsx` for the homepage and `app/about/page.tsx` for the About page.
- Use plain React server components and CSS; do not add client state, APIs, databases, or new dependencies.
- Remove the temporary `_sites-preview` skeleton and remove `react-loading-skeleton` from dependencies because the final site will not use it.
- Use the visual direction from the mockup/inspiration: black text on warm white, thin grid rules, large uppercase name, small metadata block, asymmetric numbered project tiles, minimal arrow links, editorial spacing, and a subtle animated background made with CSS gradients/grid lines.
- Number every project in the JSON with a display string (`"01"`, `"02"`, etc.) and render that number visibly in the project tile grid.
- Treat Concepts IA as project `01` with the exact links and improved copy below.
- Use the supplied Concepts IA MP4 as the Concepts IA media if available. Source path: `/Users/gabrielazifferman/Downloads/concepts-ia.mp4`. Destination path: `public/media/concepts-ia.mp4`. If the source is not readable, create the JSON entry with `"media": { "type": "placeholder", "src": "", "alt": "Concepts IA project preview" }` and continue.
- Treat Horizontal Media Rail as project `02` with the exact repo link and improved copy below. Live link is not available, so use an empty string for `liveLink`.
- Use the supplied Horizontal Media Rail WebM as the project `02` media if available. Source path: `/Users/gabrielazifferman/Downloads/carousel.webm`. Destination path: `public/media/horizontal-media-rail.webm`. If the source is not readable, create the JSON entry with `"media": { "type": "placeholder", "src": "", "alt": "Horizontal Media Rail project preview" }` and continue.
- Treat Jobs Agent Admin as project `03` with the exact repo link and improved copy below. Live link is not available, so use an empty string for `liveLink`.
- Use the supplied Jobs Agent Admin PNG screenshot as the project `03` media if available. Source path: `/Users/gabrielazifferman/Desktop/screenshots/Screenshot 2026-07-22 at 10.28.21 PM.png`. Destination path: `public/media/jobs-agent-admin.png`. If the source is not readable, create the JSON entry with `"media": { "type": "placeholder", "src": "", "alt": "Jobs Agent Admin dashboard preview" }` and continue.
- Treat Salsa ARG as project `04` with the exact live link and improved copy below. No repo link has been provided, so use an empty `repoLinks` array.
- Use the supplied Salsa ARG WebM as the project `04` media if available. Source path: `/Users/gabrielazifferman/Downloads/salsa.webm`. Destination path: `public/media/salsa-arg.webm`. If the source is not readable, create the JSON entry with `"media": { "type": "placeholder", "src": "", "alt": "Salsa ARG ecommerce preview" }` and continue.
- Treat Monogram Challenge as project `05` with the exact live link, repo link, and improved copy below.
- Use the supplied Monogram Challenge WebM as the project `05` media if available. Source path: `/Users/gabrielazifferman/Downloads/monogram.webm`. Destination path: `public/media/monogram-challenge.webm`. If the source is not readable, create the JSON entry with `"media": { "type": "placeholder", "src": "", "alt": "Monogram Challenge preview" }` and continue.
- Keep the separate About page copy polished but editable in JSON.

## Files in scope
- `app/data/portfolio.json` — new source of truth for identity, navigation, about copy, contact, and projects.
- `app/page.tsx` — replace skeleton homepage with JSON-driven work grid.
- `app/about/page.tsx` — new separate About page using JSON copy.
- `app/layout.tsx` — update site metadata and remove starter wording.
- `app/globals.css` — implement the full visual system, responsive layout, background, tiles, and About page styles.
- `app/_sites-preview/SkeletonPreview.tsx` — delete temporary starter skeleton.
- `app/_sites-preview/preview.css` — delete temporary starter skeleton CSS.
- `public/media/concepts-ia.mp4` — optional copied video asset for the first project.
- `public/media/horizontal-media-rail.webm` — optional copied video asset for the second project.
- `public/media/jobs-agent-admin.png` — optional copied image asset for the third project.
- `public/media/salsa-arg.webm` — optional copied video asset for the fourth project.
- `public/media/monogram-challenge.webm` — optional copied video asset for the fifth project.
- `tests/rendered-html.test.mjs` — replace starter skeleton assertions with portfolio route assertions.
- `package.json` — remove unused `react-loading-skeleton`.
- `package-lock.json` — refresh after dependency removal.

## JSON content spec
Create `app/data/portfolio.json` with this top-level shape:

```json
{
  "person": {
    "name": "Gaby Zifferman",
    "shortName": "Gaby",
    "roles": ["Senior Frontend Developer", "Multimedia Designer", "AI Enthusiast"],
    "location": "Barcelona",
    "email": "",
    "availability": "Available for selected frontend, interaction, and AI product work."
  },
  "navigation": [
    { "label": "Work", "href": "/" },
    { "label": "About", "href": "/about" }
  ],
  "home": {
    "intro": "I design and build expressive web experiences where frontend engineering, multimedia design, and AI product thinking meet. My work blends clean systems, editorial interfaces, and interactions that make complex ideas feel approachable.",
    "gridLabel": "Selected projects"
  },
  "about": {
    "headline": "Frontend craft for editorial, educational, and AI-powered products.",
    "body": [
      "I am a frontend developer and multimedia designer based in Barcelona, with more than eight years of experience turning visual systems into responsive, usable interfaces.",
      "My work sits between design and engineering: I care about typography, motion, interaction details, component systems, and the architecture that keeps products maintainable after the first launch.",
      "Lately I have been focused on AI-adjacent tools and learning experiences, especially projects that make technical material clearer, warmer, and easier to explore."
    ],
    "details": ["Frontend development", "Interaction systems", "Multimedia design", "AI education", "Design implementation"]
  },
  "contact": {
    "cta": "Get in touch",
    "note": "Open to thoughtful collaborations, product teams, and personal projects with a strong visual point of view.",
    "links": []
  },
  "projects": []
}
```

Populate `projects` with five entries. The first entry must be:

```json
{
  "number": "01",
  "slug": "concepts-ia",
  "name": "Concepts IA",
  "description": "A responsive AI education platform built with Next.js, TypeScript, and Vercel. Designed in Figma, the project pairs an editorial learning experience with a considered interaction system for exploring AI concepts.",
  "techStack": ["Next.js", "React", "TypeScript", "CSS Modules", "SWR", "Vercel", "Figma"],
  "liveLink": "https://concepts-ia-gabyzif.vercel.app/",
  "repoLinks": [
    { "label": "Frontend", "href": "https://github.com/gabyzif/concepts-ia-fe" },
    { "label": "Backend", "href": "https://github.com/gabyzif/concepts-ia-be" }
  ],
  "media": {
    "type": "video",
    "src": "/media/concepts-ia.mp4",
    "alt": "Concepts IA responsive AI education platform preview"
  },
  "size": "large",
  "align": "left",
  "status": "published"
}
```

The second entry must be:

```json
{
  "number": "02",
  "slug": "horizontal-media-rail",
  "name": "Horizontal Media Rail",
  "description": "A TV-first horizontal media rail challenge built with React, TypeScript, and Vite. The interface focuses on keyboard navigation, focused-first rail behavior, Zustand-powered state, and a responsive visual system for TV, tablet, and mobile contexts.",
  "techStack": ["React", "TypeScript", "Vite", "Zustand", "SCSS Modules", "Sass", "ESLint", "Vitest", "Playwright"],
  "liveLink": "",
  "repoLinks": [
    { "label": "GitHub", "href": "https://github.com/gabyzif/cinematic-rail" }
  ],
  "media": {
    "type": "video",
    "src": "/media/horizontal-media-rail.webm",
    "alt": "Horizontal Media Rail keyboard navigation preview"
  },
  "size": "medium",
  "align": "right",
  "status": "published"
}
```

The third entry must be:

```json
{
  "number": "03",
  "slug": "jobs-agent-admin",
  "name": "Jobs Agent Admin",
  "description": "A job-search tracking dashboard and sourcing agent for frontend roles. It organizes opportunities, reviews outcomes, surfaces traction patterns, and helps show what is and is not working across a multi-week search through ATS/email ingestion, eval-style scoring, manual review, pipeline tracking, and an admin UI for momentum, waiting, closed, and backlog states.",
  "techStack": ["Bun", "TypeScript", "OpenAI API", "HTML", "CSS", "Vanilla JavaScript", "JSON", "ATS integrations", "Gmail/IMAP parsing"],
  "liveLink": "",
  "repoLinks": [
    { "label": "GitHub", "href": "https://github.com/gabyzif/job-agent-exploration" }
  ],
  "media": {
    "type": "image",
    "src": "/media/jobs-agent-admin.png",
    "alt": "Jobs Agent Admin dashboard showing job search metrics, run logs, and pipeline states"
  },
  "size": "large",
  "align": "left",
  "status": "published"
}
```

The fourth entry must be:

```json
{
  "number": "04",
  "slug": "salsa-arg",
  "name": "Salsa ARG",
  "description": "A Shopify-powered ecommerce experience built with Next.js for Salsa ARG. The project brings product storytelling, responsive shopping flows, and a polished frontend layer together around a fashion retail experience.",
  "techStack": ["Next.js", "React", "Shopify", "E-commerce", "CSS", "Vercel"],
  "liveLink": "https://salsasite.vercel.app/",
  "repoLinks": [],
  "media": {
    "type": "video",
    "src": "/media/salsa-arg.webm",
    "alt": "Salsa ARG ecommerce storefront preview"
  },
  "size": "medium",
  "align": "left",
  "status": "published"
}
```

The fifth entry must be:

```json
{
  "number": "05",
  "slug": "monogram-challenge",
  "name": "Monogram Challenge",
  "description": "A focused Next.js frontend challenge exploring a polished monogram-led web experience. The build emphasizes responsive composition, clean interaction details, and a tight visual system around a compact brand moment.",
  "techStack": ["Next.js", "React", "CSS", "Vercel"],
  "liveLink": "https://challenge-monogram.vercel.app/",
  "repoLinks": [
    { "label": "GitHub", "href": "https://github.com/gabyzif/challenge-monogram" }
  ],
  "media": {
    "type": "video",
    "src": "/media/monogram-challenge.webm",
    "alt": "Monogram Challenge frontend preview"
  },
  "size": "small",
  "align": "right",
  "status": "published"
}
```

## Steps

- [x] 1. In `app/data/portfolio.json`, create the full JSON content described above. Verify the file is valid JSON with `node -e "JSON.parse(require('fs').readFileSync('app/data/portfolio.json','utf8'))"`.
- [x] 2. If the Concepts IA MP4 is readable at the source path described in Decisions, copy it to `public/media/concepts-ia.mp4`. If not readable, update only the first project's `media` object to the placeholder fallback described in Decisions. Verify `public/media/concepts-ia.mp4` exists only when the JSON points to it.
- [x] 3. If the Horizontal Media Rail WebM is readable at the source path described in Decisions, copy it to `public/media/horizontal-media-rail.webm`. If not readable, update only the second project's `media` object to the placeholder fallback described in Decisions. Verify `public/media/horizontal-media-rail.webm` exists only when the JSON points to it.
- [x] 4. If the Jobs Agent Admin PNG is readable at the source path described in Decisions, copy it to `public/media/jobs-agent-admin.png`. If not readable, update only the third project's `media` object to the placeholder fallback described in Decisions. Verify `public/media/jobs-agent-admin.png` exists only when the JSON points to it.
- [x] 5. If the Salsa ARG WebM is readable at the source path described in Decisions, copy it to `public/media/salsa-arg.webm`. If not readable, update only the fourth project's `media` object to the placeholder fallback described in Decisions. Verify `public/media/salsa-arg.webm` exists only when the JSON points to it.
- [x] 6. If the Monogram Challenge WebM is readable at the source path described in Decisions, copy it to `public/media/monogram-challenge.webm`. If not readable, update only the fifth project's `media` object to the placeholder fallback described in Decisions. Verify `public/media/monogram-challenge.webm` exists only when the JSON points to it.
- [x] 7. In `app/page.tsx`, remove all imports and metadata related to `_sites-preview`. Import `portfolio` from `./data/portfolio.json`. Render a homepage with: sticky/minimal header, name block, roles/location metadata, intro, numbered project grid, and contact footer. Each project card must render number, media, title, description, stack tags, live link when present, repo links when present, and a draft label when `status` is `draft`.
- [x] 8. In `app/page.tsx`, implement project media rendering locally in the file: video when `media.type === "video"` and `media.src` is truthy; image when `media.type === "image"` and `media.src` is truthy; otherwise a styled placeholder panel. Use `autoPlay`, `muted`, `loop`, `playsInline`, and `aria-label`/fallback text for video previews. Use a plain `<img>` with meaningful `alt` text for image previews. Do not use `next/image`.
- [x] 9. In `app/about/page.tsx`, create the About route. Import the same JSON and render header/navigation, about headline/body/details, and contact CTA. Keep this page more text-focused than the homepage.
- [x] 10. In `app/layout.tsx`, update metadata to title `Gaby Zifferman — Frontend Developer & Multimedia Designer` and description `Portfolio of Gaby Zifferman, a Barcelona-based frontend developer and multimedia designer working across editorial interfaces, interaction systems, and AI education.` Remove all starter wording. Keep the existing font setup.
- [x] 11. In `app/globals.css`, replace the starter CSS with the complete site styles. Implement: warm white background, black text, thin borders, CSS animated grid/background texture, responsive asymmetric project grid, stable media dimensions, compact tags, accessible focus states, mobile-first stacking, no card nesting, no gradient orbs, no oversized hero card, and no negative letter spacing.
- [x] 12. Delete `app/_sites-preview/SkeletonPreview.tsx` and `app/_sites-preview/preview.css`. If the directory becomes empty, leave the empty directory only if deletion is inconvenient; no final code may import it.
- [x] 13. Remove `react-loading-skeleton` from dependencies using `npm uninstall react-loading-skeleton`. This must update `package.json` and `package-lock.json`; do not hand-edit lockfile dependency blocks.
- [x] 14. In `tests/rendered-html.test.mjs`, replace the starter tests with route/content tests. The tests must build the worker and assert: `/` returns 200 HTML containing `Gaby Zifferman`, `Concepts IA`, `Horizontal Media Rail`, `Jobs Agent Admin`, `Salsa ARG`, `Monogram Challenge`, `01`, `02`, `03`, `04`, `05`, `Selected projects`, and no `codex-preview`; `/about` returns 200 HTML containing `Frontend craft`, `Barcelona`, and no `_sites-preview`; homepage HTML contains both Concepts IA GitHub links, the Horizontal Media Rail GitHub link, the Jobs Agent Admin GitHub link, the Salsa ARG live link, the Monogram Challenge live link, and the Monogram Challenge GitHub link.
- [x] 15. Run `npm run build`. If it fails, fix only files in scope. If the failure points outside files in scope, STOP and report the mismatch in this plan.
- [x] 16. Run `npm test`. If it fails, fix only files in scope. If the failure points outside files in scope, STOP and report the mismatch in this plan.
- [x] 17. Run `git status --short` and confirm changes are limited to files in scope plus generated build/cache files ignored by git. Do not stage or commit unless the user asks.

## Acceptance criteria (run all at the end)

- [x] `node -e "JSON.parse(require('fs').readFileSync('app/data/portfolio.json','utf8'))"` exits 0.
- [x] `npm run build` exits 0.
- [x] `npm test` exits 0.
- [x] Homepage at `/` renders the real portfolio, not the starter skeleton.
- [x] About page at `/about` renders separately.
- [x] Project data is configurable from `app/data/portfolio.json`.
- [x] Concepts IA appears as numbered project `01` with live link and both repo links.
- [x] Horizontal Media Rail appears as numbered project `02` with no live link and one GitHub repo link.
- [x] Jobs Agent Admin appears as numbered project `03` with no live link and one GitHub repo link.
- [x] Salsa ARG appears as numbered project `04` with a live link and no repo link.
- [x] Monogram Challenge appears as numbered project `05` with a live link and one GitHub repo link.
- [x] No final source file imports or mentions `_sites-preview`, `SkeletonPreview`, `react-loading-skeleton`, or `codex-preview`.

## Out of scope
- No API routes, D1, R2, authentication, CMS, or external data fetching.
- No deployment, commit, push, or pull request.
- No custom domain setup.
- No additional projects beyond the five specified entries.
- No image generation.

## Executor protocol
- Execute steps in order. Check each box as you complete it by editing this file.
- Do not read files outside **Files in scope**, except the optional media source paths described in Decisions.
- Do not improvise new routes, dependencies, data fields, colors, or content sections.
- If a step does not match reality (file missing, code differs from described, video path ambiguous beyond the specified search), STOP. Report the mismatch in a `## Blocked` section of this file and end the turn.
- Output discipline: diffs and short status lines only. No narration.
