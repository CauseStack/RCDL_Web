# Contact split — design spec

Section `contact-split`, entry `ContactSplit.astro`, root `[data-section="botly-contact-split"]`
(default `id="contact"`, so `/#contact` lands on it). Tailwind utilities only; every colour, font and
radius reads a theme token with its fallback.

## Structure

- `section` root (sans font, ink text, tracking -0.3px)
  - container `div`: centred column, `w-[min(var(--container-site,76.5rem),calc(100%_-_2.5rem))]`
    - badge `p` (chip gradient pill), optional
    - title (`headingLevel`, default `h2`)
    - cards row `div` (flex, stretch, centred)
      - info card `div` (pastel gradient): card heading (`h3` under an `h2` title; one `span` per
        `card.title` line), lead `p`, check list `ul > li[data-item="feature"]` (SVG ring + tick, text),
        email block pinned to the bottom (`mt-auto`): label `p` + `mailto:` link
      - form card `div` (grey): `form` (2-column grid, `novalidate`, `data-demo="true"` without
        `action`) with one `div[data-item="feature"]` per field (label with `for`, `*` when required,
        `input` or `textarea`), then a row with the submit `button` and the `[data-status]` live region
        (holds a screen-reader "Demo form" note in demo mode)
  - `<Form client:idle />`, `<SectionMotion client:idle />` (last child)

## Measurements

| Element | Desktop (≥1200) | 810–1199 | Phone (≤809) |
|---|---|---|---|
| Container top padding | `pt-[130px]`, no bottom padding | same | `pt-14` |
| Badge | `px-5 py-1.5`, `rounded-[32px]` | same | same |
| Badge → title | `mt-8` | same | same |
| Title → cards | `mt-[82px]` | same | `mt-[30px]` |
| Cards row | flex row, `gap-6`, `justify-center`, `items-stretch` | `flex-col` | `flex-col`, `gap-[31px]` |
| Info card | `w-[502px]`, `px-10 pt-8 pb-8` | `w-full` | `p-5` |
| Lead | `mt-8` | same | same |
| Check list | `mt-4`, `gap-4`; icon `size-[18px]` `mt-1`, `gap-3` | same | same |
| Email block | `mt-auto pt-[94px]`; link `mt-1` | same | `pt-[34px]` |
| Form card | `w-[685px]`, `p-11` | `w-full` | `p-[25px]` |
| Form grid | `grid-cols-2`, `gap-x-6 gap-y-[23px]`; non-half fields `col-span-2` | same | `grid-cols-1`, `gap-y-5` |
| Field | `flex-col gap-1.5`; label `pb-2` | same | same |
| Input | `h-[55px]`, `px-5`, `rounded-2xl` | same | `h-[51px]`, `rounded-lg` |
| Textarea | `h-[85px]`, `py-3`, `resize-y` | same | `h-[78px]` |
| Button row | `mt-px`, `gap-x-5 gap-y-2`, wraps | same | same |
| Button | `h-[55px]`, `px-8`, `rounded-[32px]` | same | same |

## Type

| Role | Family token | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Badge | `--font-sans` | `text-base` (16px) | 500 | 27.2px | -0.3px |
| Title | `--font-display` | `text-[4rem]`; phone `text-[2.25rem]` | 500 | 1.2 | -4px; phone -2px |
| Card heading | `--font-display` | `text-[2.25rem]` | 500 | 1.3 | -1.5px |
| Lead | `--font-sans` | `text-[1.125rem]` | 500 | 1.7 | -0.3px |
| Check items | `--font-sans` | `text-base` | 400 | 1.7 | -0.3px |
| Email label | `--font-sans` | `text-[1.25rem]` | 500 | 1.7 | -0.3px |
| Email link | `--font-sans` | `text-base` | 400 | 1.7 | -0.3px |
| Field label | `--font-sans` | `text-[1.125rem]` | 500 | 1.7 | -0.3px |
| Input text | inherited sans | `text-[1.125rem]` | 400 | 1.7 | -0.3px |
| Button | inherited sans | `text-[1.125rem]` | 500 | normal | -0.3px |
| Status line | `--font-sans` | `text-[0.875rem]` | 400 | 1.6 | -0.3px |

## Tokens used

| Token | Fallback | Role |
|---|---|---|
| `--font-sans` | `ui-sans-serif,system-ui,sans-serif` | body |
| `--font-display` | `ui-sans-serif,system-ui,sans-serif` | title, card heading |
| `--container-site` | `76.5rem` | container width |
| `--color-ink` | `#090c1c` | text, button fill |
| `--color-ink-muted` | `#484d67` | list, labels, placeholders, email link |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | badge (300deg) and info card (-41deg) gradients |
| `--color-surface-2` | `#f8f9fb` | form card |
| `--color-bg` | `#ffffff` | input fill |
| `--color-line` | `#eaedf0` | input border (the one allowed border) |
| `--color-accent` | `#4f46e5` | focus outlines |
| `--color-accent-ink` | `#ffffff` | button text |
| `--color-btn-from` | `#4c5064` | button hover fill |
| `--radius-card` | `1rem` | both cards |

## States and motion

- Inputs: `focus-visible:outline-2 outline-offset-2 outline-(--color-accent)`; `aria-invalid` turns the
  border `#e5484d`.
- Button: hover fill `--color-btn-from`, `[transition:background-color_0.2s]`; focus-visible outline.
- Email link: hover ink colour; focus-visible outline.
- Form.tsx / use-form.ts: on submit sets `aria-invalid` on every field, focuses the first invalid one
  and writes a message into `[data-status]`; in demo mode (no `action`) it prevents sending, shows a
  thank-you line and resets the form. With `action` a valid form posts normally.
- SectionMotion.tsx / reveal.ts: badge, title and both cards carry `data-enter` + `reveal.rise`
  (`data-stagger="top"`): fade in from `translate-y-8`, opacity 0.8s and translate 0.9s
  `cubic-bezier(0.22,1,0.36,1)`, 90ms per stagger step. Nothing is hidden without JavaScript or with
  `prefers-reduced-motion: reduce`.

## Assets

No image files. The check icon is an inline 18px SVG (ring + tick, `stroke-current`).

## Responsive

- `max-[1199px]`: cards stack (`flex-col`), both cards `w-full`.
- `max-[809px]`: top padding `pt-14`, title 36px / -2px, cards gap 31px and `mt-[30px]`, info card
  `p-5`, card heading lines run inline, email block `pt-[34px]`, form card `p-[25px]`, one form column
  with `gap-y-5`, inputs 51px high with `rounded-lg`, textarea 78px.
