# Solution grid — design spec

Section `solution-grid`, entry `SolutionGrid.astro`, root `[data-section="botly-solution-grid"]`.
Tailwind v4 utilities only; tokens are read with fallbacks. Mobile rules use `max-[809px]:`.

## Structure

- `section` > content column (`max-w-(--container-site,76.5rem)`):
  - centred heading: gradient badge `p`, title (`h2`, one `span` per line);
  - `ul` bento grid of 4 `li` cards (`data-item="feature"`): mockup, `h3`, `p`. Order: email (`MockEmail`), lead (`MockLead`, inside a 1.47% vertical padding box), CRM (`MockCrm`, spans 2 columns), integrations (`MockApps`, column 3, spans 2 rows).
- Mockups use `MockFrame.astro` (`@container`; canvas `--spacing` = `100cqw / width`): email 344 × 220, lead 338 × 207, CRM 760 × 237 (transparent; white sub-cards), apps 344 × 640.
- Island at the end: `SectionMotion` (client:idle).

## Measurements

| Element | Desktop | ≤809px |
|---|---|---|
| Section padding | `px-5 pt-[130px] pb-[65px]` | `pt-[60px] pb-0` |
| Badge | `h-[39px] px-5`, radius 32px | same |
| Title | `mt-8` | same |
| Grid | `mt-[117px]`, 3 columns, `gap-x-6` | `mt-[60px]`, 1 column, `gap-[23px]` |
| Small cards | `mx-0.5 mt-3.5` (388px wide, 14px down) | full width |
| CRM card | `col-span-2 mt-6` | full width |
| Apps card | `col-start-3 row-span-2 row-start-1` | full width |
| Card | radius `--radius-card`, `px-6 pt-8 pb-8` | same |
| Card title / text | `mt-6` / `mt-2` | same |
| Canvas parts (canvas px) | email rows 32 high, 19 apart, bars 150 × 12; lead thumb 64, pill 306 × 40; CRM pills 42 high, chart card 281 × 182, rows 461 × 57 (gap 5), status pill 94 × 38; apps rows: mark 42, pitch 79, toggle 36 × 22 | scales |

## Type

| Role | Family | Size / line height | Weight | Tracking |
|---|---|---|---|---|
| Badge | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Title | `--font-display` | 48px / 62.4px (36px / 46.8px) | 500 | -2.2px |
| Card title | `--font-display` | 24px / 36px | 500 | -1px |
| Card text | `--font-sans` | 16px / 27.2px | 400 | -0.3px |
| Mockup text | `--font-sans` | 14–20 canvas px / 1.4 | 400–600 | normal |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--color-ink` | `#090c1c` | text |
| `--color-ink-muted` | `#484d67` | card text, mockup labels |
| `--color-ink-soft` | `#7c8094` | mockup captions |
| `--color-surface` | `#f4f5f8` | cards, status pills |
| `--color-line` | `#eaedf0` | mockup dividers |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | badge gradient (297deg) |
| `--radius-card` | `1rem` | cards, mockup frames |
| `--container-site` | `76.5rem` | content width |
| `--font-display` / `--font-sans` | system sans | type |

## States and motion

- Badge, title and the two small cards: `enter.rise` (fade in, rise 50px; 0.8s/0.9s `cubic-bezier(0.22,1,0.36,1)`, 120ms stagger).
- CRM and apps cards: `enter.fade` (opacity 0.9s), as on the source.
- Toggles are drawn, not interactive. No JavaScript or reduced motion: all visible.

## Assets

No image files. Post thumbnail (`PostThumb.astro`), channel icons, app marks (`AppGlyph.astro`, invented apps) and the chart are inline SVG. `avatars` (optional URLs: 3 lead pill, 4 client pill, 3 rows) fill the avatar slots; without them neutral lavender slots show.

## Responsive

- ≤809px: single column in source order (email, lead, CRM, apps), 23px apart; mockups scale to the card width (302px at 390).
- Desktop: 392px columns; the two small cards sit 14px lower than the tall apps card, the CRM card 24px under them.
