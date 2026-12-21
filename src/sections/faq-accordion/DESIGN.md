# FAQ accordion — design spec

Section `faq-accordion` of the Botly template. Entry `FaqAccordion.astro`; helpers `Accordion.tsx` (React island,
`client:load`) with `use-accordion.ts`, `SectionMotion.tsx` + `use-section-motion.ts` + `reveal.ts` (motion kit) and
`content.ts` (`FaqItem` type, sample badge, title lines and six Q&As). Root `[data-section="botly-faq-accordion"]`
with `data-open-index` (prop `openIndex`, default 0). Tailwind utilities only.

## Structure

1. Root `section`.
2. Inner `div`, `max-w-[808px]`, centred.
3. `header` (centred grid): badge `p`, title (`h2` default) with one `br` between the `title` lines. Both
   `data-enter`, `data-stagger="head"`.
4. `ul` of card `li` (`data-enter`, `data-stagger="rows"`): `h3` > `button` (`data-faq-btn`, `aria-expanded`,
   `aria-controls`, `group`) with a 16px plus/minus SVG and the question `span`; then the panel `div`
   (`role="region"`, `aria-labelledby`, `data-expanded`, `data-faq-panel`) > clip `div` > answer `p`.
5. Server markup ships every card open, so without JavaScript all answers show.
6. `<Accordion client:load />` and `<SectionMotion client:idle />` last.

## Measurements

| Element | Value |
| --- | --- |
| Root | `px-5 pt-[65px] pb-[120px]`; <810px `pt-[30px] pb-[60px]` |
| Badge | `px-5 py-1.5`, radius `32px` |
| Title | `mt-8` |
| List | `mt-20` (`mt-[30px]` <810px), grid gap `18px` |
| Card | radius `--radius-card` (16px), tinted fill, no border |
| Button | `p-6`, gap `32px` icon → text, `items-start`; icon `size-4`, `mt-[9px]` |
| Answer | `pl-[70px] pr-[15px] pb-[37px]` |
| Closed card | 82px for a one-line question at 1440 |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | `1rem` | 500 | 1.7 | -0.3px |
| Title | `--font-display` | `3rem` (`2.25rem` <810px) | 500 | 1.3 | -2.2px |
| Question | sans | `1.25rem` | 500 | 1.7 | -0.3px, colour `#333333` |
| Answer | sans | `1rem` | 400 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | background |
| `--color-ink` | `#090c1c` | badge, title |
| `--color-ink-muted` | `#484d67` | answers |
| `--color-surface-2` | `#f8f9fb` | card fill |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | badge gradient, 297deg |
| `--color-accent` | `#4f46e5` | button focus outline |
| `--radius-card` | `1rem` | card and button radius |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

## States and motion

- One card open at a time (`use-accordion.ts`); clicking the open one closes it.
- Panel height: `grid-rows-[0fr]` ↔ `data-[expanded=true]:grid-rows-[1fr]`, 0.45s `cubic-bezier(0.22,1,0.36,1)`.
- Icon: the vertical stroke scales to `scale-y-0` when open (plus → minus), 0.35s.
- Focus: 2px accent outline, offset 2. Scroll reveal: heading then cards rise (`reveal.rise`, 90ms stagger).
- Reduced motion: transitions off, content in place.

## Assets

No image files.

## Responsive

- <810px: title `2.25rem`, padding 30px top / 60px bottom, list `mt-[30px]`; the card keeps its 24px padding and 70px answer indent.
