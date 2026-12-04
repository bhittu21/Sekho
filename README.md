# Sekho (শেখো)

**Sekho turns scattered YouTube videos into a course matched to your level, with quizzes, a final exam and a verifiable certificate.**

> **Static Round 1 mockup — all data is pre-filled.** There is no backend, database, API route or AI/LLM call. Every "AI" result (the diagnostic, the course build, the grading) is pre-written demo data in `src/data/demo.ts` played back with animations. The only external resource is YouTube embeds via `youtube-nocookie.com`.

Built for **Aethermind 2026 National Innovation Challenge** (BUCC), track 2.6 Education (Edtech), aligned with **SDG target 4.4** (relevant skills for employment).

![Landing page](docs/screenshots/landing.png)

## The problem and the idea

YouTube already has a free lesson for every topic and level, but playlists are made for someone else. Beginners get lost and stronger learners sit through basics. Sekho fixes the order and the fit: it finds your real level, keeps only the minutes of each video you need, sequences them across channels, checks you with quizzes, adapts when you struggle, and proves the result with an exam and a certificate employers can verify.

The interface makes that idea visible: every lesson is drawn as the **kept slice of its full video** (the "cut bar"), with timestamps. The look is warm cream paper with navy ink and one muted blue under a slow moving aurora, with liquid glass cards, a floating glass navbar, a moving navy mesh gradient in the hero and gradients that animate with scroll. The logo is an open book with a bookmark (see `DESIGN.md` and `docs/brand/`). Visual inspiration came from browsing freefrontend.com and a CodePen collection of gradient and glass effects; no code was copied from them, and every effect is written in this repo with CSS and framer-motion.

## The demo flow (every screen is clickable)

Demo learner: **Rafi**, 2nd-year EEE student in Dhaka, learning C++ for an internship in 6 weeks at 1 hour a day.

| Route | Screen |
|---|---|
| `/#/` | Landing: problem, how it works, SDG 4.4, institutions, pricing teaser |
| `/#/login` | Fake "Continue with Google" |
| `/#/onboard` | Chat with 5 diagnostic questions, then a learning profile |
| `/#/building` | 7-step animated course-building pipeline, auto-opens the course |
| `/#/course` | Course player: sidebar by week, embedded clip with start/end, "Why this video" |
| (modal) | Lesson quiz. Answer a pointers question wrong to see a catch-up lesson added |
| `/#/dashboard` | Day-by-day plan, streak, weekly progress, skill bars |
| `/#/exam` | 5 MCQ + short answer + coding task, grading animation, 84% result |
| `/#/certificate` | Printable certificate of completion |
| `/#/verify/SHK-2026-C0471` | Public verification page |
| `/#/business` | Free for learners, Talent Discovery for companies |

Tip: progress is saved in `localStorage`. To replay the demo from the start, clear site data or run `localStorage.clear()` in the browser console.

## Screenshots

| | |
|---|---|
| ![Onboarding](docs/screenshots/onboarding.png) | ![Building](docs/screenshots/building.png) |
| ![Quiz](docs/screenshots/quiz.png) | ![Catch-up lesson added](docs/screenshots/course-catch-up.png) |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Exam result](docs/screenshots/exam-result.png) |
| ![Certificate](docs/screenshots/certificate.png) | ![Business](docs/screenshots/business.png) |

Mobile (375px): ![Mobile landing](docs/screenshots/mobile-landing.png) ![Mobile course](docs/screenshots/mobile-course.png)

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4 (design tokens in `src/index.css`, documented in `DESIGN.md`)
- [React Router](https://reactrouter.com) with `HashRouter` for static hosting
- [lucide-react](https://lucide.dev) icons
- [framer-motion](https://motion.dev) animation (respects `prefers-reduced-motion`)
- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT): draws the certificate QR code locally in the browser
- Fonts bundled from npm via [Fontsource](https://fontsource.org): Newsreader, Figtree, JetBrains Mono, Noto Sans Bengali, Noto Serif Bengali (no font CDN)

Outside resources at runtime: **YouTube iframe embeds (`youtube-nocookie.com`) only.**

## AI tools used

This prototype was designed and built with AI assistance. Every tool used:

- **Claude** (Anthropic): planning, copy drafting, Bangla translation drafts.
- **Claude Code** (Anthropic): wrote the code, ran the build, git commits.
- **hallmark** skill (`nutlope/hallmark`): lead design process, the three visual directions, `sloplint` design audit run on every route.
- **frontend-design** skill (`anthropics/skills`): component-level polish guidance.
- **ui-ux-pro-max** skill (`nextlevelbuilder/ui-ux-pro-max-skill`): colour and typography direction for the warm neutral + muted blue redesign, and its pre-delivery UX checklist.
- **Playwright / Puppeteer** (headless Chromium via `puppeteer-core`): screenshot review of every screen at 320 to 1440px in English and Bangla. The Playwright MCP server was planned but not installed, because the `claude` CLI was not on the PATH; the same review ran through `puppeteer-core` scripts instead.

No image or video on the site is AI-generated. The logo is a hand-built SVG. The learner Rafi, his answers, progress and exam result are a fictional demo persona. The statistics are real and cited below.

## Project structure

```
src/
  data/demo.ts      # ALL content: persona, lessons, quizzes, exam, stats, prices
  pages/            # one file per route
  components/       # shared UI (Button, Card, CutBar, QuizCard, VideoPlayer, Sidebar...)
  i18n/             # en.ts, bn.ts (landing + nav labels), language toggle
  lib/              # demo progress state, time formatting
DESIGN.md           # chosen design tokens: colour, type, spacing, motion
CLAUDE.md           # project rules and competition constraints
```

## Sources for every number on the site

| Figure | Source |
|---|---|
| 13.5% of university graduates unemployed; 885,000 unemployed graduates | BBS Labour Force Survey 2024, reported by CPD: https://cpd.org.bd/employment-growth-remains-stalled-as-opportunities-fail-to-expand/ |
| 3.13% completion; 52% of registrants never open the course | Reich and Ruipérez-Valiente, "The MOOC Pivot", *Science* 363 (2019), HarvardX and MITx on edX, 2017–18: https://doi.org/10.1126/science.aav7958 |
| 49.8M YouTube users in Bangladesh; 82.8M internet users | DataReportal, Digital 2026: Bangladesh: https://datareportal.com/reports/digital-2026-bangladesh |

The 13 course clips are real public YouTube videos (Programming with Mosh, Bro Code, freeCodeCamp.org, Tech With Tim, The Cherno, CodeBeauty, Caleb Curry, Neso Academy, Apna College, and Anisul Islam for the Bangla catch-up). Start and end times follow each video's own chapter markers. Prices on `/business` are planned prices, labelled as such. The course-building counters on `/building` are a labelled prototype simulation.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks and builds to dist/
npm run preview  # serves the production build
```

## License

[MIT](LICENSE)
