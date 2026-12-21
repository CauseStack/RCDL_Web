# Integration pills — design spec

Section `integration-pills`, entry `IntegrationPills.astro`, root
`[data-section="botly-integration-pills"]`. Tailwind utilities only; every colour, font and radius
reads a theme token with its fallback.

## Structure

- `section` root (side inset, sans font, ink text, tracking -0.3px)
  - pastel panel `div` (gradient, large radius)
    - container `div`: `w-[min(var(--container-site,76.5rem),calc(100%_-_2.5rem))]`, centred
      - title (`headingLevel`, default `h2`), centred
      - rows wrapper `div` (flex column, centred): one `ul` per row (`apps.slice(0, firstRow)` and the
        rest), each `li[data-item="logo"]` a white pill: `AppGlyph` (64px SVG) + name `span`
  - `<SectionMotion client:idle />` (last child)

## Measurements

| Element | Desktop (≥810) | Phone (≤809) |
|---|---|---|
| Root side inset | `px-3.5` (14px) | `px-2` (8px) |
| Panel | `rounded-[96px]`, `pt-[130px] pb-[119px]` | `rounded-[30px]`, `pt-[60px] pb-[60px]` |
| Title → pills | `mt-[81px]` | `mt-10` |
| Rows | `gap-5` between rows; pills `gap-5`, `flex-wrap`, `justify-center` | every pill on its own line (`flex-col`, `items-center`), `gap-5` |
| Pill | `h-24` (96px), `rounded-[56px]`, `pl-5 pr-9`, `gap-4` | same |
| Glyph | `size-16` (64px) | same |
| First row | `firstRow` pills (default 5) | n/a |

## Type

| Role | Family token | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Title | `--font-display` | `text-[3rem]`; phone `text-[2.25rem]` | 500 | 1.3 | -1px |
| Pill name | `--font-sans` | `text-[1.25rem]` | 400 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--font-sans` | `ui-sans-serif,system-ui,sans-serif` | pill names |
| `--font-display` | `ui-sans-serif,system-ui,sans-serif` | title |
| `--container-site` | `76.5rem` | container width |
| `--color-ink` | `#090c1c` | text |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | panel gradient at -47deg |
| `--color-bg` | `#ffffff` | pill fill (separated from the panel by tone; no outline) |

## States and motion

- No hover states (pills are not links).
- SectionMotion.tsx / reveal.ts: the title and every pill carry `data-enter` + `reveal.rise`; pills
  share `data-stagger="pills"`, so they rise one after another (90ms per step). Fade in from
  `translate-y-8`, opacity 0.8s and translate 0.9s `cubic-bezier(0.22,1,0.36,1)`. Nothing is hidden
  without JavaScript or with `prefers-reduced-motion: reduce`.

## Assets

No image files. `AppGlyph.astro` draws ten original 64 × 64 SVG glyphs (`leaf`, `check`, `cloud`,
`note`, `bevel`, `chat`, `star`, `swirl`, `fox`, `arc`) with literal fills; none is a real brand mark.
The app names are invented samples.

## Responsive

- `max-[809px]`: side inset 8px, panel radius 30px and 60px padding, title 36px, pills `mt-10` and one
  pill per line, centred.
