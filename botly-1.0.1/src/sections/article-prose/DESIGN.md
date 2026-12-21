# Article prose — design spec

Article body from a typed `blocks` array. Entry `ArticleProse.astro`, quote glyph `QuoteMark.astro`, types and sample in `content.ts`, root `[data-section="botly-article-prose"]`.

## Structure

- `section` → column `div` (max `63.5rem`, centred) → one element per block:
  `paragraph` → `p`; `heading` → `h2`; `list` → `ol` of `li`; `quote` → `blockquote` (QuoteMark `svg` + `p`).
- `SectionMotion` island (`client:idle`).

## Measurements

| Element | Desktop (≥810px) | Phone |
|---|---|---|
| Section padding | `px-5`, `pb-[130px]`, no top padding | `pb-[61px]` |
| Space between blocks | `mt-[30px]` | same |
| Space around a quote | `mt-14` (56px) | `mt-[30px]` |
| List | `list-decimal`, `pl-[23px]`, items `mt-[30px]` | same |
| Quote card | `p-6`, `gap-8`, row, radius `--radius-card` | column, centred |
| Quote mark | `45×45` | same |

## Type

- Body and list: Inter `1.125rem`/`1.9125rem`, `-0.3px`, colour `color-mix(ink 82%, white)`.
- Heading `sm` (blog): display, medium, `1.5rem`/`2.25rem`, `-1px`, same softened ink. Heading `lg` (case study): `2.25rem`/`2.925rem`, `-1.5px`, `--color-ink-muted`.
- Quote: display, medium, `1.5rem`/`2.25rem`, `-1px`, `--color-ink-muted`; phone Inter `1rem`/`1.7rem`, centred.

## Tokens used

`--color-bg`, `--color-ink`, `--color-ink-muted`, `--color-panel-from`/`--color-panel-to` (quote gradient `-47deg`), `--radius-card`, `--font-display`, `--font-sans`. No borders, no shadows.

## States and motion

Each paragraph, heading, list item and quote rises once as it enters the view (`reveal.rise`, 0.8–0.9s). Static without JS and with reduced motion.

## Assets

`QuoteMark.astro`: an original two-stroke quote glyph, `currentColor`.

## Responsive

Under 810px the quote card stacks (mark above, text centred, Inter 16px) and the spacing around it drops to 30px; the column fills the width minus 20px gutters.
