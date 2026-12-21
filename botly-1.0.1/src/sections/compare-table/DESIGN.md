# Compare table — design spec

Section `compare-table` of the Botly template. Entry `CompareTable.astro`; helpers `GroupBar.astro` (tinted group
bar), `Mark.astro` (check or cross icon with a screen-reader word), `SectionMotion.tsx` (React island) with
`use-section-motion.ts`, `reveal.ts` and `content.ts` (types `CompareGroup`, `CompareRow`, sample plans and four
groups). Root `[data-section="botly-compare-table"]`. Tailwind utility classes only; tokens read with fallbacks.

## Structure

1. Root `section`: white background, sans font, ink text, -0.3px tracking.
2. Container `max-w-(--container-site,76.5rem)`, head column with badge `p` and the title (`h2` default), one
   `span.block` per title line.
3. From 810px a `table` (fixed layout, separate borders, no spacing): `thead` row = an empty `td` (sr-only
   "Feature") + one `th scope="col"` per plan; one `tbody` per group: a `th scope="colgroup"` spanning all columns
   that holds `GroupBar`, then a `tr` per feature: `th scope="row"` label + one `td` per plan with `Mark`.
4. Under 810px a stacked block per plan: `h3` plan name, then per group a `GroupBar` and a `ul` of rows (label
   left, mark right).
5. `<SectionMotion client:idle />` last.

## Measurements

| Element | Value |
| --- | --- |
| Section padding | top 60px, bottom 0; top 130px from 810px |
| Container side padding | 1.25rem; 1.5rem from 810px; 0 from 1272px |
| Badge | padding 0.375rem 1.25rem, radius 32px; badge → title 2rem |
| Title max width | 36rem |
| Title → table | 61px; header cells padding 1.25rem top and bottom |
| Table columns | 4 equal (label + 3 plans) |
| Group bar | height 82px, padding-x 1.5rem, radius `--radius-card` 1rem; icon 24px; gap 2rem (table) / 1.5rem (lists) |
| Feature row | padding-bottom 2rem; padding-top 2rem (first row of a group) or 31px plus a 1px top divider |
| Label cell | padding-left 22px |
| Mark cell | padding-left 1.75rem, centred (icons sit 14px right of the column centre) |
| Mobile title → first plan | 50px; plan blocks 1.25rem apart; plan name padding-left 1.25rem |
| Mobile first group bar | 1.25rem below the plan name; later groups follow the last row directly |
| Mobile row | padding 2rem 0.625rem 2rem 1.25rem (31px top after a divider), gap 1.25rem, mark box 1.5rem |
| Icons | check 20px (circle r 8.25 + tick, stroke 1.25); cross 24px (stroke 1.5) |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |
| Title | `--font-display` | 2.25rem; 3rem from 810px | 500 | 1.3 | -2.2px |
| Plan header (table) | `--font-sans` | 1.25rem | 500 | 1.7 | -0.3px |
| Plan name (mobile h3) | `--font-display` | 1.5rem | 500 | 1.5 | -1px |
| Group name | `--font-sans` | 1.25rem | 500 | 1.7 | -0.3px |
| Feature label | `--font-sans` | 1.125rem | 400 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role |
| --- | --- | --- |
| `--color-bg` | #ffffff | background |
| `--color-ink` | #090c1c | text and icons |
| `--color-line` | #eaedf0 | row dividers |
| `--color-panel-to` | #f9e9fd | group bar gradient end (start #f8f4f3, 94deg) |
| `--color-chip-from` / `--color-chip-to` | #eef3fc / #ffecf3 | badge gradient (297deg) |
| `--font-display` / `--font-sans` | ui-sans-serif, system-ui, sans-serif | type |
| `--radius-card` | 1rem | group bars |
| `--container-site` | 76.5rem | container |

## States and motion

- Reveal: badge, title, the table and each mobile plan block carry `data-enter` + `reveal.rise` (from 2rem lower,
  opacity 0.8s, translate 0.9s, cubic-bezier(0.22,1,0.36,1)).
- No hover states (the table is static content).
- Without JavaScript and with `prefers-reduced-motion` everything shows in place.

## Assets

No image files. Layers, check and cross icons are inline SVG in `currentColor`.

## Responsive

- Under 810px: the table is hidden and the stacked per-plan lists show; 60px top padding; title 2.25rem.
- From 810px: the table shows, the lists hide; 130px top padding; title 3rem.
- From 1272px: no container side padding.
