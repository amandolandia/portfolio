# Amanda Gomes — Design System

A design system for the personal brand and portfolio of **Amanda Gomes**, a digital
product designer (Product Designer @ CESAR, MSc student @ UFPE). It systematizes and
elevates her existing portfolio site into reusable tokens, components, UI kits and
presentation slides.

> **Brief:** evolve the current site (warm, soft, editorial) toward something **cooler
> and more modern** while keeping its **playful, warm, human** spirit and improving the
> organization of the system.

## Sources
- **Live site:** https://amandagomes.design/ (home, projetos, publicações, sobre, contato)
- **Reference screenshot:** `assets/reference/current-site-home.png`
- Live image assets referenced by kits/cards: `amandagomes.design/assets/amanda-gomes.jpg`,
  `…/amandaprofile2.webp` (Amanda's own photos).

The original site is bilingual **PT/EN**, research-led, with a soft warm gradient, serif
headlines, pastel "Research / Strategy / Interface" method cards, mono-uppercase section
eyebrows, a skills row with diamond separators, and one bold **coral** accent on
pill-shaped buttons.

---

## What changed vs. the legacy site (the "evolution")
- **Cooler base.** The warm cream gradient gives way to a cool, navy-tinted neutral ramp
  and a confident **deep indigo-navy blue** (`#2B3A82`) primary. A warm **sunset orange**
  (`#F26430`) is the *secondary* accent so the brand keeps its playful heart.
- **A proper type system.** Editorial **DM Serif Display** (display) + friendly
  **Hanken Grotesk** (UI/body) + **Space Mono** for eyebrows, tags and metadata — the
  "designer index" touch.
- **Tokenized everything** — color, type, spacing, radii, shadows, motion — with semantic
  aliases so themes can flip without touching components.
- **Two opt-in themes:** `[data-accent="coral"]` (closer to the legacy warmth) and
  `[data-surface="ink"]` (dark sections / footers).

---

## CONTENT FUNDAMENTALS — how the brand writes

- **Bilingual, PT-first.** Portuguese is primary; English mirrors it. Keep both in sync.
- **First person, warm and direct.** Copy is written as *"eu" / "I"* — "Como eu transformo
  ideias em produtos.", "Um pouco sobre mim.". The reader is addressed gently, never sold to.
- **Lowercase mono eyebrows.** Section overlines are short, lowercase, mono, letter-spaced:
  *"how I work", "a small sample", "publications", "contato"*. They name the section softly.
- **Serif titles are sentence-case statements with a period.** "Projects worth showing.",
  "Pesquisa, design e tecnologia em diálogo." — calm, declarative, a little editorial.
- **Nav and small labels are lowercase** ("home", "projetos", "publicações", "sobre",
  "contato"). Tags/skills are Title or UPPERCASE mono.
- **Tone:** humane, reflective, research-minded. Talks about *separating symptoms from real
  problems*, *acolhimento* (warmth/welcome), *reducing anxiety*. Confident without bravado.
- **Emoji:** used **sparingly and only with intent** — a 👋 in a chat bubble, flags on the
  language switch. Never decorative emoji in headings or buttons.
- **Punctuation flourish:** the middle dot `·` separates metadata ("CIDI 2025 · Blucher"),
  and a `◆` diamond separates the skills row.

---

## VISUAL FOUNDATIONS

- **Color vibe.** Cool, modern, optimistic. Deep indigo-navy primary + sunset-orange secondary over cool
  off-whites (`--paper #FBFCFE`). Six **pastel surfaces** (sky, periwinkle, coral, mint,
  butter, lilac) carry the playful, human side and back the method cards & slide blocks.
  A warm cream alt (`--paper-warm`) is available for editorial moments (quote slides).
- **Type.** DM Serif Display at tight tracking (−0.02 to −0.03em) for big statements, with
  *italic spans* used to color-emphasize a key phrase (name, role) in primary or accent.
  Hanken Grotesk for body at 1.5–1.65 line-height. Space Mono, uppercase, 0.16em tracking,
  for eyebrows/tags/metadata.
- **Backgrounds.** Soft, never flat: a signature `--gradient-brand` (cool blue → warm
  blush) on heroes, plus large blurred radial "blobs" of primary/accent at low opacity.
  Section dividers can go full deep-blue with faint concentric rings. Dark closing sections
  use near-black navy (`--ink-900`) with glowing blobs.
- **Layout.** Centered, generous. Max content width `--container 1200px`, reading measure
  `~760px`, fluid `--gutter`. Section rhythm via `--section-y` (clamp 4–9rem). Hero, section
  headers and footer are center-aligned; case-study body and "about" are left-aligned.
- **Corners.** Soft, never sharp. Cards use `--radius-xl (28px)` / `--radius-2xl (36px)`;
  inputs `--radius-md (14px)`; all buttons/tags/nav are **full pills** (`--radius-pill`).
- **Cards.** White surface, 1px `--border` hairline, `--shadow-sm` at rest, lifting to
  `--shadow-lg` and a primary-tinted border on hover (`translateY(-4px)`). Pastel method
  cards have no border and lift the same way.
- **Shadows.** Soft, cool-tinted (navy-based rgba), layered (ambient + contact). Six steps
  xs→xl plus a `--shadow-brand` primary-tinted glow and `--shadow-focus` ring.
- **Borders.** Hairline `--ink-200` default; `--border-strong` for outline buttons/inputs.
  On dark surfaces, borders become low-opacity white.
- **Transparency & blur.** The NavBar is a floating glass pill: `color-mix` 80% surface +
  `backdrop-filter: blur(14px)`. Used intentionally for the sticky nav, not everywhere.
- **Motion.** Gentle and quick. `--dur-base 200ms` with `--ease-out`; a `--ease-spring`
  (slight overshoot) is reserved for playful moments. Hover = lift + shadow deepen + (on
  links) the arrow gap widens. Press = settle to `translateY(0)` / subtle `scale(0.985)`.
  No bounce loops on content; everything respects `prefers-reduced-motion`.

### WHIMSY & MOTION (the playful layer)
The brand is warm, human and **playful** — not corporate-flat. A dedicated whimsy layer
makes that explicit, inspired by expressive retro-portfolio references (qclay.design,
hellodani.co, and a green/amber groovy résumé layout):
- **Sparkle (✦).** The signature 4-point twinkle star is THE brand motif — scatter a few
  (varied size/color/delay) around heroes, section titles, cards and hover states. It even
  rides in the wordmark ("Amanda Gomes ✦"). Component: `Sparkle`.
- **Echo / outline marquee type.** Big hollow (text-stroke) words scrolling slowly behind
  hero & footer — the retro "PORTFOLIO / RESUME" ghost-type look. Component: `MarqueeText`
  with `outline`.
- **Kinetic strips.** Skills scroll as an infinite cobalt marquee band (mono uppercase,
  sparkle-separated) instead of a static row.
- **Scroll reveals.** Sections fade-and-rise into view (IntersectionObserver toggling
  `.ds-reveal`), staggered by child index.
- **Ambient float & parallax.** Hero gradient blobs drift (`ds-drift`), the avatar and
  about-photo bob (`ds-anim-float`), and the hero sparkle layer follows the pointer with a
  soft parallax. The scroll cue bobs (`ds-anim-bob`).
- **Playful hover.** Approach cards wiggle (`ds-wiggle`) on enter; cards lift; marquees
  pause on hover.
- All of the above is **defined once** in `tokens/animations.css` (keyframes + `.ds-anim-*`
  / `.ds-reveal` helpers) and **fully disabled under `prefers-reduced-motion`** — reveals
  snap to visible, ambient loops stop.
- **Hover/press states.** Primary/accent buttons darken one step and lift; secondary
  borders adopt the primary color; tags/nav links wash with primary tint. Presses shrink
  slightly. Focus always shows the 3px translucent primary ring.
- **Imagery.** Warm, candid, human photography (Amanda's portraits). Rounded heavily
  (`--radius-2xl`) with a soft `--shadow-lg`. Project previews are shown as friendly
  WhatsApp-style chat mockups (her work is conversational design) on pastel backgrounds.

---

## ICONOGRAPHY

- The legacy site uses **simple line icons** (a magnifier, a line chart, a browser window)
  inside the method cards — thin, rounded-cap strokes, single color.
- This system standardizes on **Lucide-style line icons**: `viewBox 0 0 24 24`, stroke
  weight **1.6–1.75**, round caps/joins, `currentColor` fill `none`. A small inline set
  lives in `ui_kits/website/icons.jsx` (`window.Icons`): ArrowDown, ArrowRight,
  ArrowUpRight, Search, Strategy, Layout, Mail, Linkedin, Behance. For production, load the
  full **Lucide** set from CDN — it matches this weight and style 1:1.
  > ⚠️ Substitution flag: the legacy site's exact icons weren't extracted from source; we
  > standardized on the closest matching open set (Lucide). Swap in the originals if you
  > have them.
- **Emoji** appear only as content inside chat bubbles (👋 ✍️ ✅ 💚) and as **flags** in the
  `LangSwitch` (🇧🇷 🇺🇸). Not used as UI iconography.
- **Unicode glyphs** used decoratively: `·` (metadata separator), `◆` (skills divider),
  `↓ →` arrows, `"` (oversized serif quote mark on quote slides).

---

## Foundations (tokens)
Linked through the single root entry `styles.css`, which `@import`s:
- `tokens/colors.css` — neutrals, primary (deep indigo-navy), secondary (coral), pastels, semantic +
  aliases; `[data-accent="coral"]` and `[data-surface="ink"]` theme scopes.
- `tokens/typography.css` — font families, weights, scale, leading, tracking, role tokens.
- `tokens/spacing.css` — 4px grid, section rhythm, container/measure/gutter.
- `tokens/effects.css` — radii, borders, shadows, motion (easing + durations).
- `tokens/animations.css` — keyframes (float, twinkle, spin, marquee, wiggle, pop, drift,
  bob, gradient-shift) + `.ds-anim-*` / `.ds-reveal` helper classes; reduced-motion guards.
- `tokens/base.css` — light resets + `.ds-eyebrow` helper + reduced-motion.
- `fonts/fonts.css` — DM Serif Display + Hanken Grotesk + Space Mono via Google Fonts.

---

## INDEX — what's in this project

**Root**
- `styles.css` — the one stylesheet consumers link.
- `readme.md` — this file. `SKILL.md` — Agent-Skills manifest.
- `tokens/`, `fonts/` — foundations (above).
- `guidelines/` — foundation specimen cards (Type, Colors, Spacing).
- `assets/reference/` — current-site screenshot.

**Components** (`window.DesignSystem_c55586`)
- `components/core/` — **Button, IconButton, Tag, Badge, Eyebrow**
- `components/content/` — **SectionHeader, ProjectCard, PublicationItem, ApproachCard, Avatar**
- `components/forms/` — **Input, Textarea, Field, LangSwitch**
- `components/navigation/` — **NavBar**
- `components/whimsy/` — **Sparkle** (4-point twinkle star), **MarqueeText** (scrolling
  sparkle-separated band / outline echo headline)

Each directory has a `<Name>.jsx` + `<Name>.d.ts` + `<Name>.prompt.md`, and one
`@dsCard`-tagged `*.card.html` specimen.

**UI kits**
- `ui_kits/website/` — full single-page portfolio (hero, approach, projects, skills,
  publications, about, contact footer), bilingual PT/EN, interactive language toggle.
  Files: `index.html`, `data.js`, `icons.jsx`, `App.jsx`.
- `ui_kits/case-study/` — project detail / case-study page (hero, challenge, metrics,
  process, gallery, next project). Files: `index.html`, `App.jsx`.

**Slides** (`slides/`, 1280×720 each)
- `TitleSlide`, `SectionSlide`, `BigQuoteSlide`, `MetricsSlide`, `ClosingSlide`.

---

## Using the system
In any `@dsCard` HTML: link `styles.css`, load `_ds_bundle.js`, then
`const { Button, Tag, … } = window.DesignSystem_c55586;`. Do **not** `<script src>` the
`.jsx` files directly. Build new full-page designs from the UI-kit screens; build new
sections from the components; lean on the tokens for any custom CSS.
