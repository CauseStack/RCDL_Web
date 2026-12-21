# Not found — design spec

Section `not-found` of the Botly template (the 404 page). Entry `NotFound.astro`; helpers `LostBot.astro` (original
SVG illustration), `SectionMotion.tsx` (React island) with `use-section-motion.ts` and `reveal.ts`, `content.ts`
(sample copy and the `Link` type). Root `[data-section="botly-not-found"]`. Tailwind utilities only.

## Structure

1. Root `section`, centred text.
2. Inner `div`: `grid justify-items-center`, `max-w-(--container-site,76.5rem)`.
3. Illustration box `div` (`illustration` prop) > `LostBot` SVG (viewBox 400×400, `aria-hidden`): tilted pink robot
   head with a puzzled face, a red "!" balloon on a curly string, white and dark sparkles.
4. Label `p` ("Error 404") with a 16px arrow SVG.
5. Title, `h1` by default.
6. Text `p`.
7. CTA `a` with a text roll (two copies of the label in a clipped grid).
8. `<SectionMotion client:load />` last child. Items 3–7 carry `data-enter` and `data-stagger="404"`.

## Measurements

| Element | Value |
| --- | --- |
| Root | `px-5 py-[130px]`; <810px `pt-[26px] pb-[60px]` |
| Illustration | `size-[400px]`; <810px `w-full h-[273px]` |
| Label | `inline-flex`, gap `0.5rem`, `px-6 py-1.5`, radius `32px` (43px tall) |
| Title | `mt-6` |
| Text | `mt-[15px]` (`mt-4` <810px), `max-w-[636px]` |
| CTA | `mt-[41px]` (`mt-[30px]` <810px), `h-[54px]`, `px-8`, radius `28px` |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Label | `--font-sans` | `1.125rem` | 500 | 1.7 | -0.3px |
| Title | `--font-display` | `4.5rem` (`2.25rem` <810px) | 500 | 1.15 | -2.5px |
| Text | sans | `1rem` | 400 | 1.7 | -0.3px |
| CTA | sans | `1rem` | 500 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | background |
| `--color-ink` | `#090c1c` | title, label |
| `--color-ink-muted` | `#484d67` | text |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | label gradient, -55deg |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | CTA gradient, 180deg |
| `--color-accent` | `#4f46e5` | CTA focus outline |
| `--container-site` | `76.5rem` | inner max width |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

## States and motion

- Entrance on load: the illustration zooms in from `scale-94` (`reveal.zoom`), then label, title, text and CTA rise
  from `translate-y-8` (`reveal.rise`); opacity 0.8s, transform 0.9s, `cubic-bezier(0.22,1,0.36,1)`, 90ms stagger.
- CTA hover: label copies slide `-translate-y-full`, 450ms `cubic-bezier(0.22,1,0.36,1)`. Focus: 2px accent outline, offset 3.
- With reduced motion or without scripts everything shows in place; transitions are `motion-reduce:transition-none`.

## Assets

No image files: `LostBot.astro` is original inline SVG artwork (fills #f27a95, #e2557a, #fcd9e1, #f04a5a, #ef3f4e,
#5b8fd6, outline #15141a), decorative.

## Responsive

- <810px: illustration 273px tall at full width, title `2.25rem`, smaller paddings and gaps (see Measurements).
