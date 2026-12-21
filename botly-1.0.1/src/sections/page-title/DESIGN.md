# Page title — design spec

Section `page-title` of the Botly template. Entry `PageTitle.astro`; helpers `SectionMotion.tsx` (React island) with
`use-section-motion.ts` and `reveal.ts` (motion kit), `content.ts` (sample badge and title). Root
`[data-section="botly-page-title"]`. Tailwind utilities only. Used for the case-study page opening (and any inner page).

## Structure

1. Root `section`: page background, centred text.
2. Inner `div`: `grid justify-items-center`, `max-w-(--container-site,76.5rem)`, centred.
3. Optional badge `p` (`data-enter`, `data-stagger="title"`).
4. Title, `h1` by default (`headingLevel`), `data-enter`, `data-stagger="title"`.
5. `<SectionMotion client:load />` last child (hidden marker `span`).

## Measurements

| Element | Value |
| --- | --- |
| Root | `px-5`, `py-[123px]`; below 810px `pt-14 pb-[30px]` |
| Badge | `px-5 py-1.5`, radius `32px` (39px tall) |
| Title | `mt-8` (32px below the badge), one line |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | `1rem` | 500 | 1.7 | -0.3px |
| Title | `--font-display` | `4rem` (`2.25rem` <810px) | 500 | 1.2 | -4px (-2px <810px) |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | background |
| `--color-ink` | `#090c1c` | text |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | badge gradient, 300deg |
| `--container-site` | `76.5rem` | inner max width |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

## States and motion

Entrance (`reveal.rise`): badge then title fade in from `translate-y-8` (opacity 0.8s, translate 0.9s,
`cubic-bezier(0.22,1,0.36,1)`, 90ms stagger), started on load by `SectionMotion` (`client:load`). Without
JavaScript, with reduced motion or in an automated browser the content shows in place.

## Assets

No image files.

## Responsive

- <810px: title `2.25rem` / tracking -2px, padding `56px` top and `30px` bottom.
