# Featured post — design spec

Blog page heading with a featured post card. Entry `BlogFeatured.astro`, root `[data-section="botly-blog-featured"]`.

## Structure

- `section` (centred text) → chip `p` (badge) → page title (`headingLevel`, default `h1`).
- `article` card (`data-item="post"`, grid) → cover slot `div` (photo `img` when `post.image` is set) → text column: date pill `p`, post title (`h2` under an `h1`, else `h3`) holding the card link (its `::after` covers the card), excerpt `p`.
- `SectionMotion` island (`client:load`) as the last child.

## Measurements

| Element | Desktop (≥810px) | Phone |
|---|---|---|
| Section padding | `pt-[123px] pb-12`, `px-6` | `pt-[60px] pb-[31px]`, `px-5` |
| Chip | `px-5 py-1.5`, radius `32px` | same |
| Chip → title | `mt-8` (32px) | same |
| Title → card | `mt-[117px]` | `mt-[30px]` |
| Card | max width `--container-site` (76.5rem), `p-6`, grid `minmax(0,682px) minmax(0,1fr)`, `gap-10` | one column, `gap-[30px]` |
| Cover | height `373px`, `rounded-xl` (12px) | height `215px` |
| Date pill | `px-4 py-1.5`, `rounded-3xl` | same |
| Pill → title → excerpt | `mt-3`, `mt-[7px]` | `mt-3`, `mt-2` |

## Type

- Chip: Inter `1rem`/`1.7rem`, medium, tracking `-0.3px`.
- Page title: display, medium, `4rem`/`4.8rem`, tracking `-4px` (phone `2.25rem`/`2.7rem`, `-2px`).
- Post title: display, medium, `2.25rem`/`2.925rem`, `-1.5px` (phone `1.5rem`/`2.25rem`, `-1px`).
- Date: `0.875rem`/`1.4875rem`, medium. Excerpt: `1.125rem`/`1.9125rem` (phone `1rem`/`1.7rem`), `-0.3px`.

## Tokens used

`--color-bg` (page, date pill), `--color-ink`, `--color-ink-muted` (excerpt), `--color-surface` (cover slot), `--color-chip-from`/`--color-chip-to` (chip gradient at 300deg), `--color-panel-to` (card gradient `-40deg` from `#f8f4f2`), `--color-accent` (focus outline), `--container-site`, `--radius-card`, `--font-display`, `--font-sans`. No borders, no shadows.

## States and motion

- Hover: the cover scales to `1.03` over 500ms (`group-hover`); off with reduced motion.
- Focus: the title link shows a 2px `--color-accent` outline, offset 4px.
- Entrance: chip, title and card carry `data-enter` + `reveal.rise` in the `intro` stagger group (fade in from 2rem lower, 0.8–0.9s, 90ms apart). Visible without JS and with reduced motion.

## Assets

No files. The cover is a prop URL (`post.image`, 682×373 shown; pages pass a 1364×746 Unsplash crop); without it the slot is a `--color-surface` block.

## Responsive

Under 810px the card stacks (cover above text), the title drops to 36px and paddings shrink as in the table.
