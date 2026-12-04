# Sekho design system: Cut List

> Chosen direction **A, Cut List** (Dec 4, 2026). Follow this on every screen. Tokens live in `src/index.css` (`@theme` block); components read them through Tailwind utilities (`bg-paper`, `text-ink`, `border-rule`, `font-display`…). No literal colour or font-family outside that block.

## The idea

Sekho cuts the exact minutes you need out of long YouTube videos and puts them in order. So the interface borrows from a video edit timeline: every lesson is drawn as **the kept slice of its full video**, with timestamps in mono. That one device (the *cut bar*) is the signature and appears on the landing hero, the building pipeline, the course sidebar and the player.

Mood: precise and technical, the engine is visible. Calm graphite ground, chalk text, one tomato cut-marker accent.

## Colour (OKLCH)

| Token | Value | Use |
|---|---|---|
| `paper` | `oklch(26% 0.022 235)` | Page ground (graphite blue) |
| `paper-2` | `oklch(31% 0.024 235)` | Raised panels, cards, sidebar |
| `paper-3` | `oklch(21% 0.02 235)` | Insets, tracks, the uncut part of a video bar |
| `ink` | `oklch(95% 0.008 140)` | Main text (chalk), focus ring |
| `ink-2` | `oklch(86% 0.012 220)` | Secondary text |
| `muted` | `oklch(74% 0.018 225)` | Captions, meta (AA on paper and paper-2) |
| `rule` | `oklch(40% 0.022 230)` | Hairlines, borders |
| `accent` | `oklch(68% 0.2 35)` | Tomato cut marker: primary button, kept segment, playhead |
| `accent-ink` | `oklch(19% 0.02 235)` | Text on accent |
| `accent-text` | `oklch(76% 0.15 40)` | Tomato used as text on the dark ground |
| `done` | `oklch(76% 0.08 155)` | Completed lessons, correct answers, passing |
| `error` | `oklch(72% 0.15 12)` | Wrong answers, failed checks |
| `sheet` / `sheet-ink` | `oklch(97% 0.005 140)` / `oklch(22% 0.02 235)` | Light certificate surface and print |

Rules: one accent. Tomato means "the part we kept / the thing to do next". Never a gradient between hues. Contrast checked to WCAG AA (body text ≥ 4.5:1, large ≥ 3:1).

## Type

- **Display + UI:** Rethink Sans Variable (bundled via `@fontsource-variable`, no CDN). Headings weight 700, tracking −0.025em, one colour (ink).
- **Timestamps and code only:** JetBrains Mono Variable. Never for labels.
- **বাংলা:** Noto Sans Bengali Variable, used automatically when the language is Bangla.

| Step | Size | Use |
|---|---|---|
| `display` | `clamp(2.25rem, 4.2vw + 1rem, 4.5rem)` / 1.02 | Landing hero only |
| `section` | `clamp(1.75rem, 2vw + 1rem, 2.75rem)` / 1.1 | Page and section heads |
| `title` | `1.25rem–1.5rem` / 1.25 | Card titles, lesson title |
| `lead` | `1.125rem–1.25rem` / 1.5 | Hero sentence, intros |
| `body` | `1rem` / 1.55 | Everything else (never below 16px for reading text) |
| `small` | `0.875rem` | Captions, meta, labels (sentence case, never tracked capitals) |

## Space, radius, shadow

- Spacing scale (px): 4, 8, 12, 16, 24, 40, 64, 96. Mobile gutter 16px, tablet 24px, desktop 48px. Container max 1200px, centred.
- Radius: controls 8px (`rounded-control`), panels and cards 12px (`rounded-panel`), badges and pills full.
- Shadows: none on the dark ground; elevation is a lighter surface (`paper-2`) plus a `rule` hairline. Modals get `shadow-lift` (a soft dark drop) only.

## Motion

| Token | Value | Use |
|---|---|---|
| `dur-micro` | 150ms | Hover, press, colour changes |
| `dur-short` | 200ms | Toasts, quiz feedback, list inserts |
| `dur-route` | 240ms | Route transitions (fade + 8px rise) |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default |

- Animate `transform` and `opacity` only. Never `transition: all`.
- Press: `scale(0.97)`. Hover: surface lightens one step. Focus: 2px chalk outline, offset 2px, instant.
- `prefers-reduced-motion: reduce` turns every animation into an instant state change (pipeline counters jump to their final value, confetti is skipped).
- Confetti only on passing the exam.

## Components

Button (primary tomato / secondary outline / ghost), Card, Badge, ProgressBar, CutBar (signature), QuizCard, VideoPlayer (YouTube-nocookie embed, styled placeholder when `videoId === "REPLACE_ME"`), Sidebar, Navbar (wordmark, EN/বাংলা toggle, one action), Footer, Toast, Skeleton.

## Copy rules

- One primary action per screen. Sentence case everywhere. No eyebrows, no tracked capitals, no emoji icons.
- No invented facts: numbers, prices and sources are `{PLACEHOLDER}` values in `src/data/demo.ts`.
