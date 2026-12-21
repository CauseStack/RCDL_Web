# Case hero — design spec

Case-study hero. Entry `CaseHero.astro`, button types in `content.ts`, root `[data-section="botly-case-hero"]`.

## Structure

- `section` (relative, centred) → pastel panel `div` (absolute, `aria-hidden`) → content `div` (relative).
- Content: chip `p` → title (`headingLevel`, default `h1`; one `span` per line, block on desktop) → intro `p` → buttons `div` (dark `a`, white `a`) → cover slot `div` (`img` when `image` is set).
- `SectionMotion` island (`client:load`).

## Measurements

| Element | Desktop (≥810px) | Phone |
|---|---|---|
| Section padding | `pt-[117px] pb-[90px]`, `px-5` | `pt-[60px] pb-[30px]` |
| Panel | `top-[30px]`, `inset-x-5`, `bottom-[291px]`, radius `--radius-panel` | `inset-x-2`, `bottom-0`, radius `30px` |
| Chip | `px-5 py-1.5`, radius `32px` | same |
| Chip → title → intro → buttons | `mt-8`, `mt-[15px]`, `mt-[30px]` | same |
| Intro | max `37.625rem` | full width |
| Buttons | row, `gap-4`; each `h-[54px] px-8`, radius `28px` | stacked, centred |
| Cover | `mt-[117px]`, max `63.5rem`, height `550px`, radius `20px` | `mt-[60px]`, `189px` |

## Type

- Chip and buttons: Inter `1rem`/`1.7rem`, medium, `-0.3px`.
- Title: display, medium, `4rem`/`4.8rem`, `-4px` (phone `2.25rem`/`2.7rem`, `-2px`).
- Intro: `1.25rem`/`2.125rem`, `-0.3px`, `--color-ink-muted`.

## Tokens used

`--color-bg` (chip, white button), `--color-ink`, `--color-ink-muted`, `--color-panel-from`/`--color-panel-to` (panel gradient `-47deg`), `--color-btn-from`/`--color-btn-to` (dark button, top to bottom), `--color-accent-ink` (its label), `--color-surface` (white button hover, cover slot), `--color-accent` (focus), `--radius-panel`, `--font-display`, `--font-sans`. No borders, no shadows.

## States and motion

- Hover: dark button `brightness-125`, white button turns `--color-surface`, 200ms; focus: 2px accent outline, offset 3px.
- Entrance: chip, title, intro and buttons rise in the `intro` stagger group.
- Cover (`tilt.ts`): from `perspective(1200px) translateY(50px) rotateX(30deg)` to flat over 1.1s after 0.35s, as on the source. Static without JS and with reduced motion.

## Assets

None. The cover is a prop URL (1016×550 shown; pages pass 2032×1100); without it a tinted block keeps the layout.

## Responsive

Under 810px the title lines flow inline and wrap, buttons stack, the panel insets to 8px with a 30px radius and reaches the section bottom, and the cover is 189px tall inside it.
