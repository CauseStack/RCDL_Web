# Blog grid — design spec

Recent posts in two columns. Entry `BlogGrid.astro`, card `PostCard.astro`, root `[data-section="botly-blog-grid"]`.

## Structure

- `section` → container `div` (max `--container-site`) → title (`headingLevel`, default `h2`) → `ul` grid.
- `PostCard` `li` (`data-item="post"`) → cover slot `div` (+ `img`) → date pill `p` → title (`h3`/`h4`) with the card link (`::after` covers the card) → excerpt `p`.
- `SectionMotion` island (`client:idle`).

## Measurements

| Element | Desktop (≥810px) | Phone |
|---|---|---|
| Section padding | `px-6`, `pb-[131px]`, no top padding | `px-5`, `pb-[62px]` |
| Title → grid | `mt-5` (20px) | same |
| Grid | 2 columns, `gap-6` | 1 column |
| Card | `p-6`, radius `--radius-card` | same |
| Cover | height `340px`, `rounded-xl` | `215px` |
| Cover → pill → title → excerpt | `mt-6`, `mt-3`, `mt-2` | same |
| Date pill | `px-4 py-1.5`, `rounded-3xl` | same |

## Type

- Section title: display, medium, `2.25rem`/`2.925rem`, `-1.5px`.
- Card title: display, medium, `1.5rem`/`2.25rem`, `-1px`.
- Date: `0.875rem`/`1.4875rem`, medium. Excerpt: `1rem`/`1.7rem`, `-0.3px`, colour `color-mix(ink 82%, white)`.

## Tokens used

`--color-bg`, `--color-ink`, `--color-surface-2` (cards), `--color-surface` (cover slot), `--color-chip-from`/`--color-chip-to` (pill gradient `-55deg`), `--color-accent` (focus), `--container-site`, `--radius-card`, `--font-display`, `--font-sans`. No borders, no shadows.

## States and motion

- Hover: cover scales to `1.03` over 500ms; focus: 2px accent outline on the link.
- Scroll reveal: the title and every card rise (`reveal.rise`); cards of one row (`COLUMNS = 2`) form a stagger group `row-N`, 90ms apart. Visible without JS and with reduced motion.

## Assets

None. Covers are prop URLs (552×340 shown; pages pass 1104×680 crops); without one the slot is a tinted block.

## Responsive

One column under 810px with 215px covers; titles may wrap to two lines.
