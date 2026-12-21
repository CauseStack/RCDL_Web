# Case grid — design spec

Case-study cards. Entry `CaseGrid.astro`, card `CaseCard.astro`, root `[data-section="botly-case-grid"]`.

## Structure

- `section` → `ul` grid (max `--container-site`, `items-start`) → `CaseCard` `li` (`data-item="card"`) → square art slot `div` (+ `img`) → title (`headingLevel`, default `h2`) with the card link (`::after` covers the card) → excerpt `p`.
- `SectionMotion` island (`client:idle`).

## Measurements

| Element | ≥1200px | 810–1199px | Phone (<810px) |
|---|---|---|---|
| Section padding | `px-6` (24px) sides, `pb-16` (64px) bottom | same | `px-5` (20px) sides |
| Grid | max width `--container-site` (76.5rem = 1224px), 3 columns, `gap-6` (24px) | 2 columns, 24px gap | 1 column, 24px gap |
| Card | padding `p-6` (24px) with 25px bottom, radius `--radius-card` (1rem = 16px) | same | same |
| Art | square (`aspect-square`), 344px wide at 1440, radius `rounded-xl` (0.75rem = 12px) | fills the card width | fills the card width |
| Art → title | `mt-6` (24px) | same | same |
| Title → excerpt | `mt-3` (12px) | same | same |

## Type

| Role | Family | Size | Line height | Weight | Tracking | Colour |
|---|---|---|---|---|---|---|
| Card title | `--font-sans` (Inter) | 1.125rem (18px) | 1.9125rem (30.6px) | 500 | -0.3px | `--color-ink` |
| Excerpt | `--font-sans` (Inter) | 1rem (16px) | 1.7rem (27.2px) | 400 | -0.3px | `--color-ink-muted` |

## Tokens used

`--color-bg`, `--color-ink`, `--color-ink-muted`, `--color-surface` (cards), `--color-surface-2` (art slot), `--color-accent` (focus), `--container-site`, `--radius-card`, `--font-sans`. No borders, no shadows.

## States and motion

- Hover: art scales to `1.03` over 500ms; focus: 2px accent outline on the link.
- Scroll reveal: cards rise row by row (`COLUMNS = 3`, stagger group `row-N`, 90ms apart). Static without JS and with reduced motion.

## Assets

None. Art is a prop URL (344×344 shown; pages pass 688×688 crops); without it the slot is a tinted square.

## Responsive

Three columns from 1200px, two from 810px, one below; cards align to the top so a one-line title gives a shorter card.
