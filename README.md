# Sekho (শেখো)

**Sekho turns scattered YouTube videos into a course matched to your level, with quizzes, a final exam and a verifiable certificate.**

> **Static Round 1 mockup — all data is pre-filled.** There is no backend, database, API route or AI/LLM call. Every "AI" result (the diagnostic, the course build, the grading) is pre-written demo data in `src/data/demo.ts` played back with animations. The only external resource is YouTube embeds via `youtube-nocookie.com`.

Built for **Aethermind 2026 National Innovation Challenge** (BUCC), track 2.6 Education (Edtech), aligned with **SDG target 4.4** (relevant skills for employment).

![Landing page](docs/screenshots/landing.png)

## The problem and the idea

YouTube already has a free lesson for every topic and level, but playlists are made for someone else. Beginners get lost and stronger learners sit through basics. Sekho fixes the order and the fit: it finds your real level, keeps only the minutes of each video you need, sequences them across channels, checks you with quizzes, adapts when you struggle, and proves the result with an exam and a certificate employers can verify.

The interface makes that idea visible: every lesson is drawn as the **kept slice of its full video** (the "cut bar"), with timestamps.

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
| `/#/business` | Free, Pro, Campus licence, Employer verification |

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
- Fonts bundled from npm via [Fontsource](https://fontsource.org): Rethink Sans, JetBrains Mono, Noto Sans Bengali (no font CDN)

Outside resources at runtime: **YouTube iframe embeds (`youtube-nocookie.com`) only.**

## AI tools used

This prototype was designed and built with AI assistance. Every tool used:

- **Claude** (Anthropic): planning, copy drafting, Bangla translation drafts.
- **Claude Code** (Anthropic): wrote the code, ran the build, git commits.
- **hallmark** skill (`nutlope/hallmark`): lead design process, the three visual directions, `sloplint` design audit run on every route.
- **frontend-design** skill (`anthropics/skills`): component-level polish guidance.
- **Playwright / Puppeteer** (headless Chromium via `puppeteer-core`): screenshot review of every screen at 320 to 1440px in English and Bangla. The Playwright MCP server was planned but not installed, because the `claude` CLI was not on the PATH; the same review ran through `puppeteer-core` scripts instead.

No image or video on the site is AI-generated. All learner data, stats and results are demo placeholders, not real people or real figures.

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

## Things to fill in before submitting

All in `src/data/demo.ts`:

- `videoId: 'REPLACE_ME'` on each of the 13 lessons (12 + the catch-up). Also set `start`/`end` in seconds and `fullVideoMinutes` to match the real video.
- `{CHANNEL_1}` … `{CHANNEL_9}`, `{CHANNEL_REMEDIAL}`: channel names.
- `stats`: `{GRAD_UNEMPLOYMENT}`, `{COMPLETION_RATE}`, `{HOURS_LOST}` and their `{SOURCE}`.
- `sdg.measures`: `{COMPLETION_TARGET}`, `{AVG_SCORE}`, `{VERIFIED_COUNT}`.
- `pricing`: `{PRICE}`, `{CAMPUS_PRICE}`, `{EMPLOYER_PRICE}`; and `contactEmail`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks and builds to dist/
npm run preview  # serves the production build
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo `bhittu21/Sekho`.
2. Framework preset: **Vite**.
3. Build command: `npm run build`. Output directory: `dist`. Install command: `npm install` (default).
4. No environment variables are needed. Click **Deploy**.

Because the app uses `HashRouter`, deep links such as `/#/verify/SHK-2026-C0471` work on any static host without rewrite rules.

## License

[MIT](LICENSE)
