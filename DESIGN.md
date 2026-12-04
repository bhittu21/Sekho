# Sekho design system: Study Desk, liquid glass

Warm neutral paper with navy ink and one muted blue, under a slow moving aurora, with liquid glass surfaces. Tokens live in `src/index.css` (`@theme`); follow them on every screen.

## The idea

A study desk where scattered videos become one open book. The logo is an open book with a warm bookmark. The signature element is the **cut bar**: each lesson drawn as the kept slice of its full YouTube video, shown on a navy study panel on the landing page and in the course sidebar.

## Colour (OKLCH)

| Token | Value | Use |
|---|---|---|
| `paper` | `oklch(97.2% 0.012 85)` | Page ground, soft cream |
| `paper-2` | `oklch(99.3% 0.005 85)` | Cards, inputs |
| `paper-3` | `oklch(92.8% 0.022 82)` | Sand: tracks, insets, hover fills |
| `ink` | `oklch(27.5% 0.05 262)` | Navy: headings and body text |
| `ink-2` | `oklch(40% 0.04 258)` | Slate: secondary text |
| `muted` | `oklch(51% 0.03 255)` | Captions, field borders (AA on cream) |
| `rule` | `oklch(89% 0.02 80)` | Hairlines |
| `accent` | `oklch(44% 0.09 262)` | The one muted blue: links, current state, focus ring |
| `accent-soft` | `oklch(93.5% 0.025 258)` | Icon tiles, selection, streak card |
| `on-brand`, `on-brand-muted` | `oklch(97% 0.01 85)`, `oklch(85% 0.03 255)` | Text on navy panels |
| `done` | `oklch(47% 0.08 155)` | Completed, passed |
| `error` | `oklch(48% 0.14 28)` | Wrong answer, invalid ID |
| `warm` | `oklch(66% 0.12 65)` | Bookmark and streak flame only, never text |
| `sheet` | `oklch(99.6% 0.004 85)` | Certificate paper |

### Gradients (one hue family, never purple)

- `--gradient-brand`: navy to muted blue at 135deg, with a soft radial sheen (`.bg-brand`). Reserved for the hero panel, the SDG panel, primary buttons, progress fills and the logo, so it stays a signal.
- Every `.bg-brand` gradient pans as it scrolls through the viewport (CSS scroll-driven animation, `animation-timeline: view()`); browsers without it show the static gradient.
- **Aurora ground** (`AmbientBackground`): a fixed cream, peach and pale blue base with four blurred colour pools that drift on their own and slide with scroll. No page has a plain white background.
- **Hero mesh** (`MeshGradient`): a navy base with blue, sky, teal and amber pools that drift and swing, scale and rotate with scroll. The headline is a cream to sky to amber gradient that pans with scroll (`.text-gradient`).

## Liquid glass

| Class | Use |
|---|---|
| `.glass` | Cards and panels: 66–82% cream fill, 18px blur with saturation, bright top edge, soft navy drop |
| `.glass-strong` | The navbar once scrolled, modals, toasts, the sticky exam bar: 88–94% fill |
| `.glass-dark` | Glass on navy (hero panel, SDG rows, secondary hero button): navy-tinted fill so cream text keeps AA |

Every glass surface carries a cursor spotlight: `useCursorLight` writes the pointer position to `--mx`/`--my` on `:root`, and each glass `::before` draws a soft radial light there. The navbar is a floating glass pill that firms up on scroll.

## Interaction

- Buttons are glossy pills: lift 2px on hover, a light sweep crosses them (`.btn-shine`), press scales to 0.97. Variants: primary (navy gradient), secondary (glass), cream (on navy), glass-dark, ghost.
- `Tilt` leans cards toward a mouse pointer (landing stats, steps, institutions, hero panel, pricing). `Reveal` fades and lifts sections in on scroll.
- Quiz and exam options lift and glow on hover.

## Type

| Role | Face | Notes |
|---|---|---|
| Display and headings | Newsreader (variable serif) | Weight 600, letter-spacing -0.015em |
| Body and UI | Figtree (variable sans) | 16px minimum, line-height 1.6 |
| Bangla body | Noto Sans Bengali | Switched on with `html[lang="bn"]` |
| Bangla headings | Noto Serif Bengali | Same serif voice as Newsreader |
| Code and timestamps | JetBrains Mono | C++ snippets, `3:01–13:56` |

Sizes: `text-display` clamp(2.375rem to 4.75rem), `text-section` clamp(1.875rem to 3rem), `text-title` clamp(1.25rem to 1.5rem), `text-lead` clamp(1.125rem to 1.3125rem). All fonts are bundled from npm with Fontsource; no font CDN.

## Space, radius, shadow

- Spacing scale (px): 4, 8, 12, 16, 24, 40, 64, 96. Gutters 16px mobile, 24px tablet, 48px desktop. Container max 1200px, centred.
- Radius: controls 10px (`rounded-control`), panels and cards 16px (`rounded-panel`), pills full.
- Shadows are navy-tinted and soft: `shadow-soft` on cards, `shadow-lift` on the navy panels, modals and the certificate.

## Motion

| Token | Value | Use |
|---|---|---|
| `dur-micro` | 150ms | Hover, press, colour changes |
| `dur-short` | 200ms | Toasts, quiz feedback, list inserts |
| `dur-route` | 240ms | Route transitions (fade + small rise) |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Default |

- Animate `transform`, `opacity`, colour and shadow only. Never `transition: all`.
- Press: `scale(0.97)`. Primary hover: slight brightness lift and a deeper shadow. Focus: 2px muted-blue outline, offset 2px, instant (cream outline inside navy panels).
- `prefers-reduced-motion: reduce` makes every animation an instant state change: the aurora and mesh stop drifting and stop following scroll, tilt, reveal, spotlight and shine are off, and confetti is skipped.
- Confetti only on passing the exam.

## Components

Logo (`LogoMark`, `Wordmark`), Button (primary navy gradient / secondary outline / ghost), Card, Badge, ProgressBar, CutBar (signature, with an `onDark` variant), QuizCard, QuizModal, VideoPlayer (youtube-nocookie embed with start and end), Sidebar, Navbar (wordmark, EN/বাংলা toggle, one action), Footer, Toast, Skeleton, QrCode (drawn locally from the verify URL).

Brand files: `public/favicon.svg` and `docs/brand/` (logo for light and dark backgrounds, the mark alone, and an app icon).

## Copy rules

- One primary action per screen. Sentence case. No eyebrows, no tracked capitals, no emoji icons.
- No invented facts. Every statistic on the site links to its source (`stats` and `sdg.facts` in `src/data/demo.ts`). Prices are labelled "planned". The learner Rafi and his results are a fictional demo persona.
