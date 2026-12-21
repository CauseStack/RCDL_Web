# Site footer — design spec

Section `site-footer` of the Botly template. Entry `SiteFooter.astro`; helpers `Logo.astro` (mark + wordmark),
`Wordmark.astro` (the giant clipped name, SVG), `SectionMotion.tsx` + `use-section-motion.ts` + `reveal.ts` (motion
kit) and `content.ts` (types and sample copy). Root `[data-section="botly-site-footer"]`. Tailwind utilities only.

## Structure

1. Root `footer` (page background, outer margin).
2. Panel `div`: pastel gradient, `overflow-hidden` (clips the wordmark), large radius.
3. Inner `div`, `max-w-[1184px]`, centred:
   - Top row: brand block (logo link in a 56px box, blurb `p`, `mailto:` email link) and a row of column `nav`s
     (`aria-label` = title), each with a title `p` and a `ul` of links.
   - Bottom row: copyright `p` and, when `legal` has links, a `ul` of legal links (an empty list renders none).
   - Wordmark `div` > `Wordmark` SVG (`aria-hidden`).
   Brand block, each column and the bottom row carry `data-enter`, `data-stagger="footer"`; the wordmark has no reveal
   (at the very end of the page it can sit below the reveal line).
4. `<SectionMotion client:idle />` last.

## Measurements

| Element | Value |
| --- | --- |
| Root | `px-5 py-5` (20px around the panel); <810px `px-2.5` |
| Panel | radius `96px` (`30px` <810px), `pt-20`, `px-[30px]`, `px-[108px]` from 1200px; <810px `px-5 pt-[30px]`, centred text |
| Brand block | `max-w-[332px]` (330px <810px); logo box `h-14`, mark 39.5px; blurb and email `mt-3` |
| Columns | one to three, gap `118px`; 810–1199px `justify-between` gap 40px under the brand block (row gap 48px); <810px stacked, gap 30px |
| Column | title, list `mt-[15px]`, rows gap `12px` |
| Top row gap | 40px (desktop) |
| Bottom row | `mt-[105px]` (`mt-[31px]` <810px); legal list wraps, `gap-x-5 gap-y-2`, centred; <810px stacked, gap 18px |
| Wordmark | `mt-[105px]` (`mt-[34px]` <810px), full inner width, viewBox `1184 × 200` |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Logo wordmark | `--font-display` | `32.79px` | 500 | 1 | -0.04em |
| Blurb, links, copyright | `--font-sans` | `1rem` | 400 | 1.7 | -0.3px |
| Email | sans | `1rem` | 500 | 1.7 | -0.3px |
| Column title | sans | `1.125rem` | 500 | 1.7 | -0.3px |
| Giant wordmark | `--font-display` | 473 SVG units, `textLength` 1229 | 700 | — | — |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | margin around the panel |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | panel gradient, -47deg |
| `--color-ink` | `#090c1c` | titles, email, link hover |
| `--color-ink-muted` | `#484d67` | blurb, links, copyright |
| `--color-accent` | `#4f46e5` | logo mark, email hover, focus outline |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | wordmark gradient (top to the baseline) |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

## States and motion

- Links: muted → ink on hover (`transition-colors duration-200`); focus 2px accent outline, offset 3.
- Reveal: brand block, the columns and the bottom row rise in one after another (`reveal.rise`, from
  `translate-y-8`, opacity 0.8s / translate 0.9s, 90ms stagger). The wordmark is static.
- With reduced motion or without scripts everything shows in place.

## Assets

No image files. The giant wordmark is SVG text (Geist 700, gradient fill) sized to span the 1184-unit width, with the
top 200 units (about 60% of the cap height) showing.

## Responsive

- ≥1200px: panel side padding 108px; brand block left, columns right.
- 810–1199px: brand block above, columns spread below.
- <810px: 10px outer margin, 30px radius, everything stacked and centred, copyright wraps to two lines.
