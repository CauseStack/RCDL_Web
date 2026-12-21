# Problem cards — design spec

Section `problem-cards`, entry `ProblemCards.astro`, root `[data-section="botly-problem-cards"]`.
Tailwind v4 utilities only; tokens are read with fallbacks. Mobile rules use `max-[809px]:`.

## Structure

- `section` (side gutter) > pastel panel `div` > content column (`max-w-(--container-site,76.5rem)`):
  - centred heading block: white badge `p`, title (`h2`, one `span` per line);
  - `ul` grid of 3 `li` columns (`data-item="feature"`): mockup card (`MockInsights`, `MockRevenue`, `MockBoard`), `FeatureIcon` SVG, `h3` title, `p` text.
- Mockups use `MockFrame.astro`: `@container` box with the canvas size as aspect ratio; the canvas sets `--spacing` to `100cqw / 392`, so spacing utilities are canvas pixels (392 × 464).
- Island at the end: `SectionMotion` (client:idle).

## Measurements

| Element | Desktop | ≤809px |
|---|---|---|
| Section gutter | `px-5` | `px-2` |
| Panel | radius `--radius-panel` (6rem), `px-5 pt-[130px] pb-[157px]` | radius 30px, `px-3 pt-[60px] pb-[82px]` |
| Badge | `h-[39px] px-5`, radius 32px | same |
| Title | `mt-8` | same |
| Grid | `mt-[117px]`, 3 columns, `gap-6` | `mt-10`, 1 column, `gap-[89px]` |
| Mockup card | 392 × 464 (full column), radius `--radius-card` | 350 × 414 |
| Icon | `mt-[55px]`, 56px | `mt-14` |
| Column title / text | `mt-8` / `mt-[11px]`, text `max-w-[360px]` | text `max-w-[322px]` |
| Canvas parts (canvas px) | insights panel 332 × 327 at 30/30, chart at top 125 (plot 132); socials at top 383, 156 wide each; faded row 400 × 93 at -20/40, chart card 391 × 332 at 99/40; board columns at 27/32, 328 wide, task 91 high, 19 apart | scales |

## Type

| Role | Family | Size / line height | Weight | Tracking |
|---|---|---|---|---|
| Badge | `--font-sans` | 16px / 27.2px | 500 | -0.3px |
| Title | `--font-display` | 64px / 76.8px (36px / 43.2px) | 500 | -4px (-2px) |
| Column title | `--font-display` | 24px / 36px | 500 | -1px |
| Column text | `--font-sans` | 16px / 27.2px | 400 | -0.3px |
| Mockup titles | `--font-sans` | 20 canvas px / 1.4 | 600 | -0.01em |
| Mockup text | `--font-sans` | 16 / 14 canvas px | 400–500 | normal |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--color-ink` | `#090c1c` | text |
| `--color-ink-muted` | `#484d67` | column text, mockup labels |
| `--color-ink-soft` | `#7c8094` | mockup captions |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | panel gradient, pale bars |
| `--color-pink` | `#f2a5d9` | highlighted bar |
| `--color-surface` / `--color-surface-2` | `#f4f5f8` / `#f8f9fb` | mockup inner panels |
| `--radius-panel` / `--radius-card` | `6rem` / `1rem` | panel, mockup cards |
| `--container-site` | `76.5rem` | content width |
| `--font-display` / `--font-sans` | system sans | type |

## States and motion

- Badge and title: `enter.rise` (fade in, rise 50px; opacity 0.8s, translate 0.9s, `cubic-bezier(0.22,1,0.36,1)`, 120ms stagger).
- Columns: `enter.fade` (opacity 0.9s, 120ms stagger), as on the source.
- No hover states (mockups are decorative, `aria-hidden`). No JavaScript or reduced motion: all visible.

## Assets

No image files. Feature icons (`FeatureIcon.astro`) and app marks (`AppGlyph.astro`, invented apps) are original inline SVG; charts are SVG/markup. Task-board avatars come from the optional `avatars` prop; without it they are neutral lavender slots.

## Responsive

- ≤809px: 8px gutter, 30px panel radius, 36px title, single column (card, icon, title, text) with 89px between columns; mockups scale to 350px wide.
- Desktop: three 392px columns with 24px gaps.
