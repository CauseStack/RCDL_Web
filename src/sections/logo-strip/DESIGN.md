# Logo strip — design spec

Section `logo-strip` of the Botly template. Entry `LogoStrip.astro`; helpers `BrandMark.astro` (one invented brand
as inline SVG), `marks.ts` (the five mark definitions), `content.ts` (caption and `BrandLogo` list),
`SectionMotion.tsx` + `use-section-motion.ts` + `reveal.ts` (motion kit). Root `[data-section="botly-logo-strip"]`.
Tailwind utilities only. Used on the home, company and contact pages.

## Structure

1. Root `section`.
2. Inner `div`, `max-w-(--container-site,76.5rem)`, centred text.
3. Caption `p` (`data-enter`, `data-stagger="logos"`).
4. `ul` of `li` items (`data-enter`, `data-stagger="logos"`), each holding a `BrandMark` SVG
   (`role="img"`, `aria-label` = brand name): glyph + name as SVG `text` with `textLength` (`lengthAdjust="spacingAndGlyphs"`).
5. `<SectionMotion client:idle />` last child.

## Measurements

| Element | Value |
| --- | --- |
| Root | `px-[30px] pb-40` (160px); <810px `px-5 pb-[30px]`; no top padding |
| List | `mt-10`, flex, centred, wrap, gap `72px`; <810px grid `repeat(2,140px)`, gap `24px`, centred, the odd last item spans both columns, centred |
| Item | `h-16` (64px); <810px `w-[140px]` |
| Marks (width × 64) | drop 135, swirl 159, node 147, stack 233, dots 196; <810px scaled to `max-w-[140px]` |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Caption | `--font-sans` | `1.25rem` | 400 | 1.7 | -0.3px |
| Mark names | `--font-display` (dots: Georgia serif) | 32–38 SVG units | 600–700 | — | -0.02em |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | background |
| `--color-ink-muted` | `#484d67` | caption |
| `--container-site` | `76.5rem` | inner max width |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

Mark colours are fixed brand colours of the invented companies: coral #f45d48, blue #2d6bf5 with slate #262a36,
slate #33475b with orange #ff7a59, red #f0502f with navy #0f1a3c, black.

## States and motion

Caption and logos fade and rise in (`reveal.rise`, from `translate-y-8`, opacity 0.8s / translate 0.9s,
`cubic-bezier(0.22,1,0.36,1)`, 90ms stagger) when 12% inside the viewport. Visible without JavaScript and with reduced motion.

## Assets

No image files. Five invented brands (lumo, orbit, Tandem, northbeam, Tidewell) drawn as original inline SVG; no trademarks.

## Responsive

- <810px: caption wraps to three lines, logos in a 2-column grid of 140×64 cells with the fifth centred, bottom padding 30px.
