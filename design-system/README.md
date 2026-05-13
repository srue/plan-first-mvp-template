# Wanted Design System

A locally-mounted snapshot of the **Wanted Design System** (Korean recruiting platform — wanted.co.kr), reconstructed from the Figma Community file *"Wanted Design System (Community)"*.

This system serves the Wanted product family: **Wanted** (jobs/recruiting), **Wanted Gigs** (project-based work), **Wanted Space** (workspace / remote), **Wanted Agent** (AI agent product), **Wanted OneID** (cross-product identity), and **LaaS** (Logging-as-a-Service / observability infra). All of these share one foundational system; each has its own logo lockup but the visual foundation, color tokens, type scale, components, and spacing are identical across products.

## Sources

- **Figma file (Community):** *Wanted Design System (Community)* — mounted as `.fig` virtual filesystem. Top pages include `/Overview`, `/Foundation`, `/Color---Atomic`, `/Color---Semantic`, `/Typography`, `/Grid`, `/Spacing`, `/Logo`, `/Icon`, `/3-Component` (Action, Selection-and-Input, Content, Loading, Navigation, Feedback, Presentation), `/Guidelines`, `/Makers-Principle`, `/Work`.
- **Designers credited (from Overview):** Hyungjin Kil, Chaeri Oh, Doeun Kim, Sanghyo Yee, Kyungmin Park, Sungho Cho, Jisoo Lee.
- **License:** CC BY 4.0 (per the Figma file's "In conclusion" section).
- **Primary product surface:** wanted.co.kr (KR/JP/EN trilingual jobs marketplace).

---

## Index

- `colors_and_type.css` — All color tokens (atomic palette + semantic light theme) and the full Pretendard JP type scale as CSS variables and semantic classes.
- `fonts/` — Webfont files (Pretendard JP via CDN; we link from cdn.jsdelivr.net since OTF/TTF aren't in the Figma binary). **Substitution flagged below.**
- `assets/logos/` — Wanted symbol (the curly **W** mark), Wanted logotype, Wanted favicon variants. Copied directly from the Figma binary as SVG/PNG.
- `assets/icons/` — Iconography is supplied via **Lucide** CDN (substitution — see Iconography section).
- `preview/` — Design-system review cards. Each is a small standalone HTML specimen (~700×150) rendered in the Design System tab.
- `ui_kits/wanted-web/` — Hi-fi recreation of the wanted.co.kr web product surface (job feed, top nav, job-detail card cluster, footer). `index.html` shows a homepage walkthrough.
- `SKILL.md` — Manifest for use as an Agent Skill (`wanted-design`).

---

## Content fundamentals

Wanted's product copy and surface is **trilingual** — Korean (primary), English, Japanese — and the system is explicit about supporting all three with a single typeface (Pretendard JP). The voice across all three languages is:

- **Polite-formal Korean** (`-입니다 / -습니다` endings; e.g. *"파운데이션은 사용자 인터페이스를 그리는 중요한 기반으로, 컬러, 타이포그래피, 아이콘, 그리드 등을 포함합니다."*).
- **Plain professional English** — sentence case headings, no exclamation points, no marketing froth. Example from the Figma Overview: *"We believe that open source is essential in making our work environment richer and more productive."*
- **You/we** rather than "I." Designers refer to themselves as **"we"** (the Wanted Lab team) and address the reader as **"you."**
- **Sentence case for body, Title Case for nav and section titles** (e.g. "Color - Palette", "Color - Semantic", "Typography", "Looking Forward", "Before Use", "Table of Contents", "Feedback", "In conclusion").
- **No emoji** in the system or in product copy. Status and meaning are communicated with semantic color (positive / cautionary / negative / informative) and icons, never emoji.
- **Numbers and tokens are exact, not rounded.** The system surfaces opacity values as `0.05 / 0.08 / 0.12 / 0.16 / 0.22 / 0.28 / 0.35 / 0.43 / 0.52 / 0.61 / 0.74 / 0.88 / 0.97 / 1` — note the asymmetric, perceptually-tuned scale, not a clean linear ramp. Token names follow `color-{tier}-{family}-{step}` (e.g. `color-atomic-blue-50`, `color-semantic-static-white`, `color-semantic-background-elevated-normal`). Always use the full hyphen-separated name.
- **Vibe:** considered, restrained, infrastructural. The system positions itself as a craft tool for designers and engineers, not a hype piece. Copy that mentions tooling does so plainly: "Install the fonts used in the Wanted Design System below to enable text editing."

---

## Visual foundations

### Color
- **Two anchor colors carry the entire identity:** pure black `#000000` and pure white `#FFFFFF`. Black for text/UI, white for surfaces. They are the most-used colors in the file by ~10×.
- **Accent / brand:** `#0066FF` (`color-atomic-blue-50`) — Wanted's signature electric blue, used for primary buttons, links, and the section-header accent text in docs.
- **Critical / error:** `#FF4242` (`color-atomic-red-50`).
- **Positive:** `#00BF40` (`color-atomic-green-50`).
- **Neutrals are "cool":** the `coolNeutral` ramp (`#F7F7F8 → #70737C → #171719 → #000000`, 23 steps) is a slightly blue-leaning gray. There is also a true `common` gray ramp (16 steps) for chromatic-neutral pairings. Default body text is `coolNeutral-22` at `opacity-88` (≈ `rgba(46,47,51,0.88)` — *not* pure black; the system avoids #000 for body copy).
- **A full ten-family palette** beyond brand: `red, orange, redOrange, lime, green, cyan, lightBlue, blue, violet, purple, pink` — each a 12–14-step ramp. Used for accent badges, illustrations, and category tagging.
- **Opacity is a first-class token.** The 14-step opacity scale (above) is the *only* legitimate way to fade a token; you do not invent custom opacities. The `coolNeutral-25 / opacity-61` pair (≈ `rgba(55,56,60,0.61)`) is the canonical "secondary text" recipe.

### Typography
- **One typeface across KR/EN/JP: Pretendard JP** (a Pretendard fork that adds JP glyph coverage). Weights in active use: Regular (400), Medium (500), SemiBold (600), Bold (700), ExtraBold (800).
- **Wanted Sans** appears as a brand display face for the logo lockup and a few hero moments (sizes 24px, 72px). Treat it as ceremonial.
- **18 type styles in 7 tiers:** Display 1/2/3 → Title 1/2/3 → Heading 1/2 → Headline 1/2 → Body 1 (Normal/Reading) → Body 2 (Normal/Reading) → Label 1 (Normal/Reading) → Label 2 → Caption 1/2. Sizes: 56 / 40 / 36 / 32 / 28 / 24 / 22 / 20 / 18 / 17 / 16 / 15 / 14 / 13 / 12 / 11 px.
- **Letter-spacing scales inversely with size** (per Pretendard's correction table): Display 1 is `-0.0319em`, Body 1 is `+0.0057em`, Caption 2 is `+0.0311em`. Always pair the listed size with the listed letter-spacing — they're not independent.
- **"Reading" line-heights are looser** (1.6+) for paragraph copy; "Normal" line-heights (1.4–1.5) are for UI labels.

### Spacing & layout
- **8-base spacing scale** with 16/24/32/48/64 most common. Cards use `64px` outer padding and `48px` between content blocks. Section gaps in long-form layouts are `96–128px`.
- **Container radii follow size:** `4 / 8 / 12 / 16 / 24 / 32` — small chips at 4–8, buttons at 8–12, cards at 16–24, marketing surfaces at 32+.
- **Cards are white on white-ish gray** with a thin neutral line (`1px solid rgba(112,115,124,0.22)` — i.e. `coolNeutral-50 / opacity-22`). They almost never use shadow as the primary affordance.

### Backgrounds
- The default canvas is `color-semantic-background-elevated-normal` (≈ `#FFFFFF` in light theme). The "page" sits on a faint `coolNeutral-99` (`#FAFAFB`) when a card needs to pop.
- **Backgrounds are flat.** No gradients in foundational UI. No textures or noise patterns. No hand-drawn illustrations as background. Hero surfaces in the Figma file *do* use full-bleed photographic imagery (people-at-work shots) on marketing pages — warm, naturalistic, slightly desaturated; never overlaid with gradient washes.

### Animation
- The system itself doesn't ship a motion spec, but the components imply: **subtle, fast, opacity- and color-driven** transitions. No bounces. No spring-y overshoot. Use `cubic-bezier(0.4, 0, 0.2, 1)` (standard material-style ease) at `120–200ms` for state changes.

### Hover / press states
- **Hover:** background tints darker by one step on the same family ramp (e.g. `blue-50 → blue-55`), or text gains `opacity-88 → opacity-100`. Outline buttons darken their border one notch.
- **Press:** background goes one *more* step darker; no scale transform. The system does **not** use shrink-on-press.
- **Focus:** a `2px` outline in `color-atomic-blue-50` with a `2px` offset; never a glow.
- **Disabled:** `color-semantic-interaction-disable` (≈ `coolNeutral-99` background, `coolNeutral-50 / opacity-28` text).

### Borders, shadows, elevation
- **Borders are hairline and neutral.** `1px solid rgba(112,115,124,0.22)` is the system default. Strong dividers use solid black `4px` only as section separators in long-form documentation.
- **Four-step shadow scale** (semantic):
  - **emphasize** — `0 4px 6px -1px rgba(23,23,23,0.06), 0 2px 4px -2px rgba(23,23,23,0.06)`
  - **strong** — `0 10px 15px -3px rgba(23,23,23,0.07), 0 4px 6px -2px rgba(0,0,0,0.07)`
  - **heavy** — `0 16px 24px -6px rgba(23,23,23,0.08), 0 6px 10px -4px rgba(23,23,23,0.08)`
  - **heavyHeavy** — `0 24px 38px -10px rgba(23,23,23,0.12), 0 10px 15px -5px rgba(23,23,23,0.1)`
- All shadows are **warm-cool neutral** (`rgba(23,23,23,*)`), never tinted.

### Transparency, blur, "protection gradients"
- **Transparency is opacity-only**, drawn from the 14-step scale.
- **Blur is rare**; the system does not lean on glass/frosted effects. When used (overlays / modals scrim), the recipe is `rgba(0,0,0,0.4)` with no blur on the scrim itself.
- **No protection gradients** — when text sits over imagery the photo is selected to provide enough contrast on its own, or a solid colored capsule frames the text.

### Imagery
- **Warm, naturalistic photography** — people at work, hands on keyboards, office plants. Slightly desaturated, never B&W, no grain filter. Avoid stock-corporate "diverse handshake" energy.
- Photos sit at `Ratio=1:1` or `4:3` in cards, `16:9` in heroes. Never circle-cropped except for avatars.

### Layout rules
- **Top nav is fixed** at the top of the viewport on web; height `64–72px`.
- **Mobile bottom nav** uses 5 items max with monochrome line icons; the active item gets `color-atomic-blue-50` fill on the icon, text label below.

---

## Iconography

Wanted ships its own custom icon library inside the Figma file (the `/Icon` page references components like `NameCircleFillFalse`, `NameCheckThickThickTrue`, `NameLogoApple2`, `NameNavigationRecruit`, etc.) — a single-stroke, 24×24-grid set with **two consistent variants per icon**: outlined (`Fill=False`) and filled (`Fill=True`). Most icons also have a `Thick=True/False` toggle and a `Tight=True/False` for tight-vs-airy bounding boxes. Brand-action icons (Apple/Google/Facebook for OAuth, plus product navigation icons named `Navigation/Recruit / Career / Social / Mypage / Menu`) are first-class members of the set.

**Substitution flag:** the raw SVG geometry for these icons is partially extracted in the `.fig` binary, but isn't a clean exportable set inside this snapshot. For prototyping, this design system substitutes **[Lucide](https://lucide.dev)** (CDN), which matches Wanted's house style (single-stroke, 24×24, 1.75–2px stroke, rounded joins). When building production-grade Wanted artifacts, swap Lucide for the real Wanted icon font — please attach it and I'll integrate it.

- **Iconography format:** SVG (no icon font shipped here).
- **Emoji:** **never** used in the system or in product copy.
- **Unicode glyphs as icons:** **never** — except for the chevron family which is rendered as a real SVG component named `chevronRightTightSmall` (one of the most-instanced components in the file at 85×).
- **Logos** (Apple, Google, Facebook) live alongside icons in the `/1-Theme/components` directory and follow the same 24×24 grid.

---

## How to use this system

If you're an agent producing Wanted-branded artifacts (slides, landing pages, prototypes, internal mocks):

1. Link `colors_and_type.css` and the Pretendard JP webfont (see `<link>` snippet in that file).
2. Use semantic CSS variables (`--fg-neutral-primary`, `--bg-elevated-normal`, etc.) over atomic ones in component code; reach for atomic only when you genuinely need a non-semantic accent.
3. Use the `.h1 / .body-1 / .caption-1` semantic classes for type rather than hand-setting `font-size + line-height + letter-spacing`.
4. Pull logos from `assets/logos/`; pull icons from Lucide CDN.
5. Reference `ui_kits/wanted-web/` components for hi-fi pieces of the product UI.

See `SKILL.md` for the agent-skill manifest.
