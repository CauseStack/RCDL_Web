# Site header — design spec

Section `site-header` of the Botly template. Entry `SiteHeader.astro`; helpers `Logo.astro` (mark + wordmark),
`PagesMenu.tsx` (React island: the "All Pages" trigger and its morphing dark panel), `MobileMenu.tsx` (React
island: burger + right-hand drawer), `use-dismiss.ts` (Escape / outside-click hook) and `content.ts` (types and
sample links). Root `[data-section="botly-site-header"]`. Tailwind utilities only. In the page flow, not sticky.

## Structure

1. Root `header` (`relative z-50`, page background).
2. Row `div` (`relative z-0`, its own stacking context): a 3-column grid `1fr auto 1fr` at ≥1024px, a flex row below.
   - Logo link (`aria-label="<brand> home"`) > `Logo` (six-blade pinwheel SVG 36×36 + wordmark `span`).
   - `nav[aria-label=Main]` (`relative`, hidden below 1024px) > `ul`: first `li` holds `PagesMenu`, then one `li` per link.
     `PagesMenu`: wrapper `div` > trigger `button` (`aria-expanded`, `aria-controls`, label + 16px chevron) and the
     panel `div` (`data-open` when open), absolutely centred under the whole nav, holding one `ul` per column (one to three columns of any length).
   - Right `div`: the CTA `a` (text roll: two copies of the label in a clipped grid) and, below 1024px, `MobileMenu`:
     burger `button` (`aria-expanded`, `aria-controls`, `aria-label` Open/Close menu; three SVG lines that become a
     cross), a backdrop `div` and the drawer `div` (`data-open`) > `nav[aria-label=Mobile]` with the "All Pages" toggle
     `button`, its collapsible list (grid rows 0fr→1fr, `inert` while closed), the plain links, then the CTA (below 810px).

## Measurements

| Element | Value |
| --- | --- |
| Row ≥1024px | `max-w-[1284px]` centred, `px-[30px]` (content 1224px at 1440), `mt-[18px]`, `h-[72px]`, `pt-1.5` (section 90px) |
| Row 810–1023px | flex, `mt-2.5`, `h-[84px]`, `pt-0` (section 94px) |
| Row <810px | `mt-0`, `h-20`, `px-5` (section 80px) |
| Logo | mark `36×36`, gap `0.375rem`, wordmark `29.88px` (0.83 × size) |
| Nav list | gap `27px`, `32px` from 1200px |
| Trigger | gap `11px` label → chevron (16×16, stroke 1.5) |
| Menu panel | top `calc(100% + 36px)` below the nav, centred (`left-1/2 -translate-x-1/2`), padding `24px` (`p-6`), radius `10px`, fill `#151514`; columns `flex items-start gap-14` (56px; short columns keep their row rhythm), rows `gap-2.5`; `::before` 36px bridge above it |
| CTA | `h-[54px]`, `px-8`, radius `28px`; gap to burger `25px` |
| Burger | `size-11` (44px) with `-mr-[7px]`, SVG 30×30, lines at y 8/15/22, x 5–25, stroke 2 |
| Drawer | fixed right, full height, `w-full max-w-[26rem]`, `px-5 pt-[88px] pb-8` (`px-[30px] pt-[100px]` from 810px), `overflow-y-auto` |
| Drawer rows | links `py-[5px]` (37.2px rows); page list `pl-4 py-1`; CTA `mt-6`, `h-[54px]` |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Root | `--font-sans` (Inter) | inherited | inherited | inherited | inherited |
| Wordmark | `--font-display` (Geist) | `29.88px` | 500 | 1 | -0.04em |
| Nav links, trigger, panel links | sans | `1rem` | 400 | 1.7 | -0.3px |
| CTA | sans | `1rem` | 500 | 1.7 | -0.3px |
| Drawer toggle | sans | `1rem` | 500 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role here |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | header and drawer background |
| `--color-ink` | `#090c1c` | text, wordmark, backdrop tint (32%) |
| `--color-ink-muted` | `#484d67` | page links in the drawer |
| `--color-accent` | `#4f46e5` | logo blades (and a 70% tint), hover/open text, focus outline |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | CTA gradient (180deg) |
| `--radius-pill` | `999px` | burger focus shape |
| `--font-sans`, `--font-display` | `ui-sans-serif, system-ui, sans-serif` | type |

## States and motion

- Links: colour → accent on hover, `transition-colors duration-200`. Focus: `outline-2 outline-offset-3` accent.
- Trigger: accent text when hovered or open; chevron `rotate-180` (300ms, `cubic-bezier(0.22,1,0.36,1)`).
- Menu panel (Stripe-style morph): closed it is `invisible`, `opacity-0`, `-translate-y-2`, clipped to
  `inset(0 32% 92% 32% round 10px)`; open: clip `inset(0 0 0 0 round 10px)`, `translate-y-0`, visible. Transition
  `clip-path 0.42s`, `translate 0.42s` (`cubic-bezier(0.22,1,0.36,1)`), `opacity 0.2s ease`, `visibility 0.42s`.
  The link block fades in `0.25s` after a `100ms` delay. Opens on mouse hover (closes 160ms after the pointer
  leaves) or on click/Enter; Escape (focus back to the trigger), an outside click, focus leaving or a link click close it.
- CTA text roll: both label copies move `-translate-y-full` on hover, 450ms `cubic-bezier(0.22,1,0.36,1)`.
- Burger: top/bottom lines `translate-y-[±7px]` + `rotate-±45`, middle fades; 300ms.
- Drawer: `translate-x-full` → `0`, 400ms `cubic-bezier(0.22,1,0.36,1)`; backdrop opacity 0 → 1, 400ms. While open
  the page does not scroll; focus moves to the first drawer control; Escape, the burger, the backdrop or a link
  closes it and Escape returns focus to the burger. It closes when the viewport reaches 1024px.
- Drawer "All Pages" list: `grid-rows-[0fr]` ↔ `[1fr]`, 400ms; chevron rotates.
- `prefers-reduced-motion`: every transition above is `motion-reduce:transition-none`; the drawer unmounts at once.

## Assets

No image files. The logo mark is an inline SVG (six blade paths rotated by 60°, centre dot); icons are inline SVG.

## Responsive

- ≥1200px: nav gap 32px.
- 1024–1199px: nav gap 27px.
- <1024px: nav hidden, row becomes flex (logo left, CTA + burger right), height 84px.
- <810px: CTA hidden in the row (shown at the drawer's bottom), row 80px, side padding 20px.
