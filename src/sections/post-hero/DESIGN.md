# Post hero — design spec

Article hero. Entry `PostHero.astro`, root `[data-section="botly-post-hero"]`.

## Structure

- `section` (relative, centred) → pastel panel `div` (absolute, `aria-hidden`) → content `div` (relative).
- Content: date row `p` (label `span` + white pill `span`) → title (`headingLevel`, default `h1`; one `span` per line, block on desktop) → author chip (avatar slot + name/role) → cover slot `div` (`img` when `image` is set).
- `SectionMotion` island (`client:load`).

## Measurements

| Element | Desktop (≥810px) | Phone |
|---|---|---|
| Section padding | `pt-[117px] pb-14`, `px-5` | `pt-[60px] pb-[41px]` |
| Panel | `top-[30px]`, `inset-x-5`, `bottom-[261px]`, radius `--radius-panel` (6rem) | `inset-x-2`, `bottom-[93px]`, radius `30px` |
| Date row | `gap-2`; pill `px-4 py-1.5`, `rounded-3xl` | same |
| Title | `mt-[15px]`, max `62.75rem` | same |
| Author | `mt-[23px]`, `gap-4`, avatar `size-16` round | same |
| Cover | `mt-[83px]`, max `63.5rem`, height `500px`, radius `20px` | `mt-[35px]`, `172px` |

## Type

- Date row: `0.875rem`/`1.4875rem`, medium, `-0.3px`.
- Title: display, medium, `4rem`/`4.8rem`, `-4px` (phone `2.25rem`/`2.7rem`, `-2px`).
- Name: `1rem`/`1.7rem` medium; role: `0.875rem`/`1.4875rem`, `--color-ink-muted`.

## Tokens used

`--color-bg` (page, date pill), `--color-ink`, `--color-ink-muted`, `--color-panel-from`/`--color-panel-to` (panel gradient `-47deg`), `--color-chip-from` (avatar slot), `--color-surface` (cover slot), `--radius-panel`, `--font-display`, `--font-sans`. No borders, no shadows.

## States and motion

- Entrance: date row, title and author rise in the `intro` stagger group (`reveal.rise`).
- Cover (`tilt.ts`): starts at `perspective(1200px) translateY(50px) rotateX(30deg)` and settles flat over 1.1s `cubic-bezier(0.22,1,0.36,1)` after 0.35s, as on the source. Without JS or with reduced motion everything sits in place.

## Assets

None. The author photo (`author.photo`, 64×64 shown) and cover (`image`, 1016×500) are prop URLs; without them the avatar is a tinted circle and the cover a tinted block.

## Responsive

Under 810px the title lines flow inline and wrap freely, the panel insets to 8px with a 30px radius and the cover is 172px tall.
