# DESIGN.md — Bungers

Design specification for the Bungers website.

**Style direction**: Streetwear / hype culture — bold, raw, confrontational. Think Supreme, Off-White, early Cactus Plant Flea Market. Not a restaurant website. A brand website that happens to sell burgers. Opened in Canggu in 2019 — it's been here, it knows its place, it doesn't need to explain itself.

---

## Color System

All colors defined as CSS custom properties on `:root`. **Three colors only — do not add others without explicit approval.**

| Token | Variable        | Hex       | Role                                               |
| ----- | --------------- | --------- | -------------------------------------------------- |
| Black | `--color-black` | `#000000` | Primary backgrounds, dominant surfaces, heavy text |
| Dark  | `--color-dark`  | `#480304` | Secondary dark zones, depth layers, section breaks |
| Red   | `--color-red`   | `#C30304` | Primary accent — CTAs, highlights, brand moments   |
| Beige | `--color-beige` | `#FFF6DF` | Text on dark, light surfaces, card backgrounds     |

### Usage rules

- **Default sections**: background `--color-black`, text `--color-beige`
- **Dark accent sections**: background `--color-dark`, text `--color-beige`
- **Light sections**: background `--color-beige`, text `--color-black`
- **Accent**: `--color-red` as punctuation — CTAs, hover states, borders, key highlights. Rarely a background.
- **No pure white** (`#FFFFFF`) anywhere
- **No additional colors** without explicit approval — work with opacity/layering of the 3 tokens if more nuance is needed

---

## Typography

### Font families

Both fonts are **self-hosted** in `./font/`. Files are `.otf` / `.ttf` — load directly via `@font-face`.

- **Display / Titles / Logo**: `atc_duel_regular`
  - File: `./font/atc_duel_regular_2025_trial.otf`
  - Used for: hero headings, section titles, burger names, logo lockup
- **Body / UI**: `Ysabeau` (variable weight)
  - File: `./font/Ysabeau-VariableFont_wght.ttf`
  - Used for: body copy, labels, navigation, menu items, prices, captions

### Type scale (mobile-first; scale up on desktop)

| Token            | Mobile | Desktop | Usage                    |
| ---------------- | ------ | ------- | ------------------------ |
| `--text-xs`      | 11px   | 12px    | Captions, meta, footer   |
| `--text-sm`      | 13px   | 14px    | Labels, tags, small UI   |
| `--text-base`    | 15px   | 16px    | Body text                |
| `--text-lg`      | 17px   | 19px    | Lead paragraphs          |
| `--text-xl`      | 20px   | 26px    | Subheadings (h3)         |
| `--text-2xl`     | 26px   | 38px    | Section headings (h2)    |
| `--text-3xl`     | 36px   | 60px    | Hero / display (h1)      |
| `--text-display` | 52px   | 96px+   | Editorial hero moments   |

### Typographic details

- **Display headings**: tight tracking (`-0.02em` to `0.01em`), heavy weight (800–900), uppercase preferred
- **All-caps labels**: generous tracking (`0.12em`+), lighter weight — section eyebrows, tags, category labels
- **Body**: neutral tracking (`0` to `0.01em`), line-height `1.55` to `1.65`
- **No italic** — use weight, color, or size for emphasis

---

## Spacing scale

8px base grid. Use these tokens consistently.

| Token        | Value |
| ------------ | ----- |
| `--space-1`  | 4px   |
| `--space-2`  | 8px   |
| `--space-3`  | 12px  |
| `--space-4`  | 16px  |
| `--space-6`  | 24px  |
| `--space-8`  | 32px  |
| `--space-12` | 48px  |
| `--space-16` | 64px  |
| `--space-24` | 96px  |
| `--space-32` | 128px |
| `--space-40` | 160px |

Section vertical padding — desktop: `--space-24` to `--space-32`. Mobile: `--space-12` to `--space-16`.

---

## Layout

- **Max content width**: 1440px
- **Default container padding**: 20px mobile, 40px tablet, 72px+ desktop
- **Whitespace is intentional.** But this brand can also pack density — controlled chaos is on-brand when warranted.

### Breakpoints

| Name    | Min width |
| ------- | --------- |
| Mobile  | 0         |
| Tablet  | 768px     |
| Desktop | 1024px    |
| Wide    | 1440px    |

---

## Radius & elevation

- **Border radius**: near-zero. `0` to `2px` maximum — no rounded cards, no pill shapes, no soft blobs.
- **Shadows**: dark-based, warm-tinted.
  - Soft: `0 2px 12px rgba(0, 0, 0, 0.25)`
  - Lifted: `0 8px 32px rgba(0, 0, 0, 0.45)`
- **Borders**: 1px solid `--color-red` or `--color-beige` used as structural elements, not just decoration

---

## Motion (Phase 2 — not implemented yet)

Reserved for later. When animations are added:

- **GSAP** for scroll-triggered and choreographed motion
- Easings: `power2.out`, `power3.inOut`, `expo.out` — never linear, never bouncy
- Durations: 0.4s–0.9s for most transitions
- Respect `prefers-reduced-motion`

---

## Imagery

- Photos provided progressively in `./images/`
- Food photography is the visual anchor — give it room, don't drown it in UI chrome
- No filters, no overlays unless explicitly requested
- Grain textures on dark sections are acceptable if they reinforce the tactile feel — ask before adding
- Aspect ratios: 16:9 or 3:2 for hero/wide shots; 1:1 or 4:5 for product/detail

---

## Brand Tone (for copy reference)

- Punchy. Irreverent. Leans hard into "Bungers."
- Short sentences. Blunt. A little confrontational.
- No "crafted with love," no "fresh ingredients," no tourism-speak
- Examples: _"Yeah, it's called Bungers."_ / _"Canggu's been eating here since 2019."_ / _"Pick one. Don't overthink it."_

---

## Don'ts

- No emoji in UI copy
- No gradient backgrounds (unless explicitly approved)
- No icon libraries without approval
- No glassmorphism, neumorphism, or SaaS-brand aesthetics
- No tropical clichés — palm trees, waves, sunsets are banned
- No rounded, friendly, or "welcoming" visual language — this place doesn't beg for your business
- No red as a background color for large sections — it's an accent, not a wall
