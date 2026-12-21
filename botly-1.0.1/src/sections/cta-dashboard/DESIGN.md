# Dashboard call to action — design spec

Section `cta-dashboard`, entry `CtaDashboard.astro`, root `[data-section="botly-cta-dashboard"]`.
Tailwind v4 utilities only; tokens are read with fallbacks. Mobile rules use `max-[809px]:`.
Its defaults are the final Botly copy: the layout renders `<CtaDashboard />` without props on every page.

## Structure

- `section` (padding gutter) > pastel panel `div` (`overflow-hidden`, centred text): title (`h2` by default), paragraph `p`, button wrapper with `PillButton`, dashboard wrapper with `Dashboard.astro` (same mockup as the hero: 1224 × 704 canvas, `[--spacing:calc(100cqw/1224)]`), clipped by the panel bottom.
- Island at the end: `SectionMotion` (client:idle).

## Measurements

| Element | Desktop | ≤809px |
|---|---|---|
| Section padding | `p-5` (20px) | `px-2.5 py-5` |
| Panel | `h-[780px]`, radius `--radius-panel` (6rem), `px-5 pt-[90px]` | height auto, radius 30px, `px-[25px] pt-[45px]` |
| Paragraph | `mt-4`, `max-w-[640px]` | same |
| Button | `mt-8`; pill `h-[54px] px-8`, radius 28px | same |
| Dashboard | `mt-[145px]`, `max-w-[1165px]`, centred; runs past the panel bottom | `mt-[33px]` (panel ends at the dashboard bottom) |

## Type

| Role | Family | Size / line height | Weight | Tracking |
|---|---|---|---|---|
| Title | `--font-display` | 72px / 82.8px (36px / 41.4px) | 500 | -2.5px |
| Paragraph | `--font-sans` | 20px / 34px | 400 | -0.3px |
| Button | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Mockup titles / text | `--font-sans` | 20, 18, 16, 14 canvas px; values 24 and 44 | 400–600 | normal |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--color-ink` | `#090c1c` | text |
| `--color-ink-muted` | `#484d67` | paragraph, mockup labels |
| `--color-ink-soft` | `#7c8094` | mockup captions |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | panel gradient (-47deg), pale bars |
| `--color-surface-2` | `#f8f9fb` | mockup cards |
| `--color-surface` | `#f4f5f8` | light button tone (PillButton) |
| `--color-line` | `#eaedf0` | mockup dividers |
| `--color-pink` | `#f2a5d9` | highlighted bar, gauge |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | dark button |
| `--color-accent` | `#4f46e5` | focus outline |
| `--radius-panel` | `6rem` | panel |
| `--font-display` / `--font-sans` | system sans | type |

## States and motion

- Button: label roll on hover (0.35s `cubic-bezier(0.22,1,0.36,1)`), `brightness-125`, 2px accent focus outline.
- Scroll reveal (`motion.ts` `enter.rise`): title, paragraph, button and dashboard fade in and rise 50px (opacity 0.8s, translate 0.9s, `cubic-bezier(0.22,1,0.36,1)`), 120ms apart, when 12% in view.
- No JavaScript or reduced motion: everything visible in place.

## Assets

No image files; the mockup is HTML and inline SVG with invented app marks. `avatars` (optional URLs) fill the campaign board; without them neutral lavender slots show.

## Responsive

- ≤809px: 10px side gutter, 30px radius, 36px title, panel height follows the content and the dashboard (≈320px wide) sits 33px under the button, nearly whole.
- Desktop: fixed 780px panel; the 1165px dashboard starts 145px under the button and is cut by the panel bottom.
