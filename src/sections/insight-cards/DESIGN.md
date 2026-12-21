# Insight cards — design spec

Section `insight-cards` of the Botly template. Entry `InsightCards.astro`; helpers `PostCard.astro` (one post),
`SectionMotion.tsx` (React island) with `use-section-motion.ts`, `reveal.ts` and `content.ts` (type `InsightPost`,
three sample posts, default CTA). Root `[data-section="botly-insight-cards"]`. Tailwind utility classes only.

## Structure

1. Root `section`: white background, sans font, ink text, -0.3px tracking.
2. Container `max-w-(--container-site,76.5rem)`; centred head with badge `p` and title (`h2` default, one
   `span.block` per line).
3. `ul` of three `PostCard` `li` (`data-item="post"`): one `a` card holding the cover frame `span` (the `img` when
   `cover` is set), a `time` date pill, the post title (`h3`, or `h2` when the section title is `h1`) and a text `p`.
4. Optional centred CTA link (prop `cta`, `null` hides it) with two stacked label copies (second `aria-hidden`).
5. `<SectionMotion client:idle />` last.

## Measurements

| Element | Value |
| --- | --- |
| Section padding | 60px top and bottom; 130px from 810px |
| Container side padding | 1.25rem; 1.5rem from 810px; 0 from 1272px |
| Badge | padding 0.375rem 1.25rem, radius 32px; badge → title 2rem; title max width 36rem |
| Title → cards | 30px; 5rem from 810px |
| Card grid | 1 column, gap 1.5rem; 3 equal columns from 810px |
| Card | padding 1.5rem, radius `--radius-card` 1rem |
| Cover frame | aspect 302/215; 344/240 from 810px; radius 12px |
| Cover → date pill | 1.5rem; pill padding 0.375rem 1rem, radius 24px |
| Pill → title | 11px; title → text 0.5rem |
| Cards → button | 30px; 5rem from 810px |
| Button | height 3.375rem, padding-x 2rem, radius 28px |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |
| Title | `--font-display` | 2.25rem; 3rem from 810px | 500 | 1.3 | -2.2px |
| Date pill | `--font-sans` | 0.875rem | 500 | 1.7 | -0.3px |
| Post title | `--font-display` | 1.5rem | 500 | 1.5 | -1px |
| Post text | `--font-sans` | 1rem | 400 | 1.7 | -0.3px, colour #333333 |
| Button | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role |
| --- | --- | --- |
| `--color-bg` | #ffffff | background |
| `--color-ink` | #090c1c | headings, pill text |
| `--color-surface` | #f4f5f8 | cards |
| `--color-line` | #eaedf0 | empty cover slot |
| `--color-chip-from` / `--color-chip-to` | #eef3fc / #ffecf3 | badge (297deg) and date pill (-55.11deg) gradients |
| `--color-accent` | #4f46e5 | focus outlines |
| `--color-accent-ink` | #ffffff | button text |
| `--color-btn-from` / `--color-btn-to` | #4c5064 / #07080e | button gradient; hover layer mixes them 70/30 |
| `--font-display` / `--font-sans` | ui-sans-serif, system-ui, sans-serif | type |
| `--radius-card` | 1rem | cards |
| `--container-site` | 76.5rem | container |

## States and motion

- Card hover: the cover scales to 1.06 (`scale 0.5s cubic-bezier(0.22,1,0.36,1)`).
- Button hover: flat layer fades in (`opacity 0.4s ease`), label rolls up one line (`translate 0.4s
  cubic-bezier(0.22,1,0.36,1)`).
- Focus-visible: 2px `--color-accent` outline, offset 3px, on cards and the button.
- Reveal: badge, title, button and each card (`data-stagger="posts"`, 90ms apart) carry `data-enter` +
  `reveal.rise` (opacity 0.8s, translate 0.9s, cubic-bezier(0.22,1,0.36,1)).
- With `prefers-reduced-motion` or scripts off everything shows in place; `motion-reduce:` removes the hover
  transitions.

## Assets

No image files. Covers are optional URLs (rendered 688 × 480, `object-cover`, eager); the template passes free
Unsplash photos without people (credits in PHOTO-CREDITS.md). Without a cover the frame shows `--color-line`.

## Responsive

- Under 810px: one column, 60px padding, title 2.25rem, cover 302/215, 30px gaps around the cards.
- From 810px: three columns, 130px padding, title 3rem, cover 344/240, 5rem gaps.
- From 1272px: no container side padding.
