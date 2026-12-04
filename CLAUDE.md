# Sekho (শেখো) — Project Context

> Read this file before every task. It is the source of truth for this repo.

## One line
Sekho is a free AI platform that turns scattered YouTube videos into a personalised course matched to the learner's level, with quizzes, a final exam and a verifiable certificate.

## Why it exists
- YouTube has free lessons for every level, but playlists are made for someone else. Beginners get lost; advanced learners waste time on basics.
- Bangladesh context: graduate unemployment is ~13.5% (BBS LFS 2024) and the core cause is a skills mismatch. Online course completion is often below 15%.
- Sekho fixes the *order and fit* of free content, then proves learning with assessment.

## Competition
- **Event:** Aethermind 2026 National Innovation Challenge, hosted by BRAC University Computer Club (BUCC). Site: https://aethermind.bracucc.org/
- **Track:** 2.6 Education (Edtech) — adaptive learning, assessment & practical skill-building
- **Primary SDG:** Target **4.4** (youth and adults with relevant skills for employment), indicator 4.4.1. Supporting: SDG 9, 10, 17.
- **Current round:** Round 1 — static frontend mockup. Due **Dec 5, 2026**.

### Round 1 judging (what this mockup must serve)
| Criterion | Weight | What the UI must show |
|---|---|---|
| Problem & solution fit | 30% | The problem is obvious within 5 seconds on the landing page |
| Market & audience | 25% | Clear target user (BD university students / job seekers) |
| Business model & scale | 20% | `/business` page with pricing and B2B offers |
| Technical feasibility & mockup | 15% | The full core flow is clickable end to end |
| SDG alignment | 10% | SDG 4.4 shown with measurable impact |

## HARD RULES (breaking these = disqualification)
1. **Static frontend only until Dec 11, 12:00 PM.** No backend, database, API routes, server code, or AI/LLM calls. All "AI" is faked with pre-filled data and animations.
2. The only external resource allowed: YouTube iframe embeds via `youtube-nocookie.com`.
3. Repo must stay public with an **MIT LICENSE**.
4. `README.md` must list every AI tool used (Claude, Claude Code, skills) and every outside library/API.
5. Any fully AI-generated image or video must be clearly labelled.
6. No invented facts on the page: no fake testimonials, fake partner logos, or made-up stats. Use `{PLACEHOLDER}` and let the team fill real numbers.

## Tech stack
- Vite + React + TypeScript + Tailwind CSS
- React Router with **HashRouter** (static hosting)
- lucide-react icons; framer-motion allowed for animation
- Deploy: Vercel (static). `npm run build` must pass with zero errors.

## Folder conventions
```
src/
  data/demo.ts      # ALL content: persona, lessons, quizzes, exam, stats, prices
  pages/            # one file per route
  components/       # shared UI (Button, Card, ProgressBar, VideoPlayer, QuizCard...)
  i18n/             # en.ts, bn.ts (landing + nav labels)
DESIGN.md           # chosen design tokens — follow on every screen
```
Never hard-code content inside components. Read it from `demo.ts`.

## Demo persona
**Rafi**, 2nd-year EEE student in Dhaka. Goal: learn C++ for an internship in 6 weeks, 1 hour a day. Knows basic syntax, weak on pointers and OOP. Assessed level: **Advanced Beginner**.

## User flow (happy path, every screen clickable)
| Route | Screen | Key interaction |
|---|---|---|
| `/` | Landing | Problem → how it works (4 steps) → SDG 4.4 → for institutions → CTA |
| `/login` | Google login (fake) | Button navigates on |
| `/onboard` | AI chat | User: "I want to learn C++" → 5 MCQ cards (2 about goals/time, 3 real C++ skill checks) → learning profile card |
| `/building` | Course generation | 6–8 s animated pipeline showing Sekho's own engine (see below) |
| `/course` | Course player | Left: lessons by week, progress, lock/check states, segment length. Right: embedded video with start/end, "Why this video" note |
| (modal) | Lesson quiz | 1–2 MCQs; one wrong answer inserts a remedial catch-up lesson (adaptive demo) |
| `/dashboard` | Progress | Day-by-day plan, streak, skill bars |
| `/exam` | Final exam | 5 MCQ + 1 short answer + 1 coding task → grading animation → 84%, pass mark 70% |
| `/certificate` | Certificate | Name, course, date, ID `SHK-2026-C0471`, QR, print/download |
| `/verify/:id` | Public verification | Shows the certificate is valid + skills covered |
| `/business` | For institutions | Free / Pro / Campus licence / Employer verification |

### The engine we show (proves "not a basic AI wrapper")
Map skill gaps → search YouTube → score videos (views, like ratio, captions, recency, length) → read transcripts → pick the exact minutes needed → sequence across channels → generate quizzes → adapt after each quiz → cache courses by (topic, level, goal) so one build serves many learners.

## Design rules
- Use the **hallmark** skill as lead designer, **frontend-design** for component polish. Follow `DESIGN.md`.
- Must be understandable by a first-time user with zero explanation. One primary action per screen.
- Banned AI-look defaults: purple→blue gradients, generic Inter-on-white, emoji as icons, glassmorphism everywhere, centred-everything hero with three identical feature cards.
- Every interactive element has hover, press and visible focus states. Motion 150–250 ms, respect `prefers-reduced-motion`.
- Skeleton loaders, smooth page transitions, confetti only on passing the exam.
- Mobile first: must look perfect at 375px. Judges will open the link on phones.
- English / বাংলা toggle in the navbar.
- WCAG AA contrast minimum.

## Workflow for Claude Code
1. Plan before code. For visual work, propose options and wait for a choice.
2. Build in stages and stop for review after each: (1) DESIGN.md + landing, (2) onboarding + building, (3) course player + quiz, (4) dashboard, exam, certificate, verify, business.
3. After each stage, use Playwright MCP to screenshot at 375px and 1440px and fix issues before reporting.
4. Finish with `/hallmark audit` and fix every Floor issue.
5. Keep commits small with clear messages (judges check Git history in later rounds).

## Business model (for /business page and copy)
- **Free** for learners: personalised courses, quizzes, certificate of completion.
- **Pro** (BDT {PRICE}/month): unlimited courses, AI tutor, verified certificate.
- **Campus licence**: universities/training centres, per student per year, with cohort dashboards.
- **Employer verification**: companies verify certificates and find skilled candidates.
- Certificates are "of completion", not accredited qualifications. Say so clearly.

## Out of scope for Round 1
Real login, real AI, real YouTube search, database, payments, ChatGPT/Claude account connection (pitched as future work via a connector).

## Key dates
- Dec 4: team registration closes
- Dec 5: Round 1 submission (deck PDF, 3-min video, GitHub repo, live prototype)
- Dec 9: Top 50 announced
- Dec 11 12:00 PM – Dec 20: 10-day build (backend/AI allowed from here; commits needed on 8 of 10 days)
- Dec 21: Demo Day at BRAC University
