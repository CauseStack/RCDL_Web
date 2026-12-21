# Dashboard hero — design spec

Section `hero-dashboard`, entry `HeroDashboard.astro`, root `[data-section="botly-hero-dashboard"]`.
Tailwind v4 utilities only; tokens are read with fallbacks. Mobile rules use `max-[809px]:`.

## Structure

- `section` (relative): pastel panel `div` (absolute, behind), then the content column.
- Content column (`max-w-(--container-site,76.5rem)`, centred): badge `p`, title (`h1`/`h2`, one `span` per line, `block` from 810px), lead `p`, button row (dark + light `PillButton`), dashboard wrapper `div[data-lift]` holding `Dashboard.astro`.
- `Dashboard.astro`: `@container` box `aspect-[1224/704]` with a canvas (`[--spacing:calc(100cqw/1224)]`, so one spacing unit = one canvas pixel):
  - left column: ad-spend card (title, caption, `BarChart`), revenue card (title, caption, `LineChart`);
  - right panel (`overflow-hidden`): header title + 1px divider, 3 stat cards (`dl`), engaged-users gauge card (SVG arc + label + value), channel revenue list (`ul`, `divide-y`), campaign board (3 columns, each a task card with `AppGlyph` and `AvatarStack`), clipped by the panel bottom.
- Islands at the end: `SectionMotion` (client:load), `DashboardLift` (client:load).

## Measurements

| Element | Desktop | ≤809px |
|---|---|---|
| Section padding | `pt-[30px] pb-[117px]` | `pt-2 pb-[60px]` |
| Panel | top 30px, left 20px, `w-[97%]`, `h-[900px]`, radius `--radius-panel` (6rem) | inset-x 8px, top 8px, `h-[800px]`, radius 30px |
| Content column | `px-5`, `px-0` from 1264px; `pt-[87px]` | `pt-[39px]` |
| Badge | `h-[39px]`, `px-5`, radius 32px | same |
| Title | `mt-8` | same |
| Lead | `mt-[15px]`, `max-w-[723px]` | same |
| Buttons | `mt-[30px]`, `gap-4`, row | column |
| Pill button | `h-[54px]`, `px-8`, radius 28px | same |
| Dashboard | `mt-24`, full column width (1224px at 1440) | `mt-[60px]` (350px wide at 390) |
| Canvas (canvas px) | 1224 × 704; left cards 391 × 334 and 391 × 346 (top 357); right panel 808 × 704 at left 416; stat cards 123 high, gap 17, at top 96; gauge/list cards 359/358 × 287 at top 236; board card 737 × 200 at top 542; gauge SVG 280 × 154 (radius 126, stroke 28) | scales with width |

## Type

| Role | Family | Size / line height | Weight | Tracking |
|---|---|---|---|---|
| Badge | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Title | `--font-display` | 64px / 76.8px (36px / 43.2px) | 500 | -4px (-2px) |
| Lead | `--font-sans` | 20px / 34px | 400 | -0.3px |
| Button | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Mockup card title | `--font-sans` | 20 canvas px / 1.4 | 600 | -0.01em |
| Mockup box title | `--font-sans` | 18 canvas px / 1.4 | 500 | normal |
| Mockup text / small | `--font-sans` | 16 / 14 canvas px | 400–500 | normal |
| Stat value / gauge value | `--font-sans` | 24 / 44 canvas px | 500 | -0.02em / -0.04em |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--color-ink` | `#090c1c` | text |
| `--color-ink-muted` | `#484d67` | lead, labels |
| `--color-ink-soft` | `#7c8094` | mockup captions |
| `--color-surface-2` | `#f8f9fb` | mockup outer cards, task cards |
| `--color-line` | `#eaedf0` | mockup dividers |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | panel gradient (-47deg), pale bars |
| `--color-pink` | `#f2a5d9` | highlighted bar, gauge |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | dark button gradient |
| `--color-surface` | `#f4f5f8` | light button hover |
| `--color-accent` | `#4f46e5` | focus outline |
| `--radius-panel` | `6rem` | panel |
| `--container-site` | `76.5rem` | content width |
| `--font-display` / `--font-sans` | system sans | type |

## States and motion

- Buttons: hover rolls the label up (`translate 0.35s cubic-bezier(0.22,1,0.36,1)`) and a copy rolls in from below; dark button `brightness-125`, light button turns `--color-surface`; `focus-visible` 2px accent outline, offset 3px. Reduced motion: no roll transition.
- Entrance (`motion.ts` `enter.rise`, SectionMotion): badge, title, lead and buttons start at opacity 0 and 50px low; they reveal in order, opacity 0.8s and translate 0.9s `cubic-bezier(0.22,1,0.36,1)`, delay `150ms + index × 150ms`.
- Dashboard (`lift`, DashboardLift): set 50px low (no fade) on hydration, lifts into place with `translate 1s cubic-bezier(0.22,1,0.36,1)` once 50% of it is visible (as on the source).
- Without JavaScript, or with `prefers-reduced-motion` (or an automated browser), nothing is hidden or moved.

## Assets

No image files. Charts, gauge and app marks (`AppGlyph.astro`, invented apps, original drawings) are inline SVG. Avatars come from the optional `avatars` prop (full image URLs, `object-cover`); without it each avatar is a neutral lavender gradient slot.

## Responsive

- ≤809px: panel 8px from the edges, 800px tall, 30px radius; 36px title that flows across lines; buttons stack; dashboard 60px below and scaled to the column width (all canvas sizes follow `100cqw/1224`).
- ≥810px: title lines break as given; the column drops its side padding from 1264px.
