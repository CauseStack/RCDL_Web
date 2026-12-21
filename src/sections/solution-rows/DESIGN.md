# Solution rows — design spec

Section `solution-rows`, entry `SolutionRows.astro`, root `[data-section="botly-solution-rows"]`.
Tailwind v4 utilities only; tokens are read with fallbacks. Mobile rules use `max-[809px]:`.

## Structure

- `section` > content column (`max-w-(--container-site,76.5rem)`):
  - centred heading: gradient badge `p`, title (`h2`, one `span` per line);
  - `ul` of 4 row cards (`li`, `data-item="feature"`): text block (`h3`, `p`, `ul` of 3 check points with an inline SVG check) and a media box (`aspect-[443/314]`) holding the mockup, centred vertically. Rows 2 and 4 put the media box first (also on phones).
- Mockups (`MockFrame.astro`, canvas `--spacing` = `100cqw / width`): posts 783 × 495 (back card + front card), channel bars (`MockEmail`, 344 × 220 at 95.3% width), clients 509 × 285 (`ClientTable`), task card 428 × 285.
- Island at the end: `SectionMotion` (client:idle).

## Measurements

| Element | Desktop | ≤809px |
|---|---|---|
| Section padding | `px-5 pt-[65px]` | `pt-[30px]` |
| Badge | `h-[39px] px-5`, radius 32px | same |
| Title | `mt-8` | same |
| Rows list | `mt-[88px]`, `gap-6` | `mt-[60px]` |
| Row card | radius `--radius-card`, `px-[72px] py-24`, items centred, space between, `gap-10` | column, `px-[15px] py-[30px]`, `gap-10` |
| Text block | `w-[486px]` | full width (320px) |
| Paragraph / points | `mt-4` / `mt-[56px]`, points `gap-3`, icon 16px + 9px gap | points `mt-10` |
| Media box | `w-[443px]`, 443 × 314 | full width, 320 × 227 |

## Type

| Role | Family | Size / line height | Weight | Tracking |
|---|---|---|---|---|
| Badge | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Title | `--font-display` | 48px / 62.4px (36px / 46.8px) | 500 | -2.2px |
| Row title | `--font-display` | 36px / 46.8px | 500 | -1.5px |
| Row text | `--font-sans` | 18px / 30.6px | 400 | -0.3px |
| Points | `--font-sans` | 16px / 27.2px | 400 | -0.3px |
| Mockup text | `--font-sans` | 14–32 canvas px | 400–500 | normal |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--color-ink` | `#090c1c` | text |
| `--color-ink-muted` | `#484d67` | row text, points, mockup labels |
| `--color-ink-soft` | `#7c8094` | mockup notes |
| `--color-surface` | `#f4f5f8` | row cards, mockup pills and client rows |
| `--color-line` | `#eaedf0` | mockup divider |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | badge gradient (297deg) |
| `--radius-card` | `1rem` | rows, mockup frames |
| `--container-site` | `76.5rem` | content width |
| `--font-display` / `--font-sans` | system sans | type |

## States and motion

- Badge, title and every row: `enter.rise` (fade in, rise 50px; opacity 0.8s, translate 0.9s, `cubic-bezier(0.22,1,0.36,1)`), when 12% in view. The mockups move with their row (the source has no separate slide).
- No hover states. No JavaScript or reduced motion: all visible.

## Assets

No image files. Post thumbnail (`PostThumb.astro`), icons and the gradient tile are inline SVG/CSS. `avatars` (optional URLs: 3 post pill, 3 client rows, 3 task card) fill the avatar slots; without them neutral lavender slots show.

## Responsive

- ≤809px: each row stacks in source order (text then mockup in rows 1 and 3, mockup first in rows 2 and 4), 40px apart; mockups scale to 320px.
- Desktop: text 486px and mockup 443px, alternating sides, 72px side padding, 96px vertical padding.
