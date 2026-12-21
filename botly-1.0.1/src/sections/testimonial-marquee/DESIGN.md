# Testimonial marquee — design spec

Section `testimonial-marquee` of the Botly template. Entry `TestimonialMarquee.astro`; helpers
`TestimonialCard.astro` (one card), `Brand.astro` (invented brand marks: eight original glyphs + wordmark),
`MarqueeMotion.tsx` (React island) with `use-marquee-visibility.ts`, `SectionMotion.tsx` (React island) with
`use-section-motion.ts`, `reveal.ts` and `content.ts` (types `Testimonial`, `Brand`, `BrandGlyph` and eight
samples). Root `[data-section="botly-testimonial-marquee"]`. Tailwind utility classes only, plus commented
`@keyframes botly-testimonial-marquee-right/-left` in a `<style>` block.

## Structure

1. Root `section` (`group/marquee`, `overflow-hidden`, style `--loop: <seconds>s`).
2. Centred head: badge `p`, title (`h2` default) with one `span.block` per line.
3. Rows grid: two rows (`group/row`), each a track (`flex w-max`, animated) holding the readable `ul` of cards and
   an `aria-hidden` copy. Top row: the list in order, moving right. Bottom row: the list rotated by half, moving
   left. Only the top row's readable cards carry `data-item="testimonial"`.
4. Card `li` > `figure`: `figcaption` (avatar `img` or a neutral round slot, name and role, `Brand`), then a
   `blockquote` with a top divider and the quote `p`.
5. `<MarqueeMotion client:idle />` and `<SectionMotion client:idle />` last.

## Measurements

| Element | Value |
| --- | --- |
| Section padding | top 60px, bottom 0; top 130px from 810px |
| Head side padding | 1.25rem; 1.5rem from 810px |
| Badge | padding 0.375rem 1.25rem, radius 32px; badge → title 2rem; title max width 36rem |
| Title → rows | 30px; 5rem from 810px |
| Row gap | 27px |
| Row padding-left | 1.25rem; 0 from 810px |
| Card | 420px wide, margin-right 1.5rem (`CARD_STEP` 444px), padding 1.5rem, radius `--radius-card` 1rem |
| Avatar | 4rem circle, gap 1rem to the name block |
| Name block | padding-top 3px, line gap 3px |
| Brand mark | min 100 × 38px, margin-top 13px, glyph ~22px, gap 0.375rem |
| Divider | 1px top border on the quote, 1.25rem above and below |
| Loop duration | items × 444px ÷ `speed` (default 25 px/s → 142.08s for eight cards) |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |
| Title | `--font-display` | 2.25rem; 3rem from 810px | 500 | 1.3 | -2.2px |
| Name | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |
| Role / quote | `--font-sans` | 1rem | 400 | 1.7 | -0.3px |
| Wordmark | inherited sans | 1.3125rem | 700 | 1 | -0.04em |

## Tokens used

| Token | Fallback | Role |
| --- | --- | --- |
| `--color-bg` | #ffffff | background |
| `--color-ink` | #090c1c | title, names, most wordmarks |
| `--color-ink-muted` | #484d67 | role and quote |
| `--color-surface-2` | #f8f9fb | cards |
| `--color-line` | #eaedf0 | quote divider, avatar slot and image placeholder |
| `--color-chip-from` / `--color-chip-to` | #eef3fc / #ffecf3 | badge gradient |
| `--color-accent` | #4f46e5 | burst and ring glyphs |
| `--color-accent-2` | #ff8600 | chevron glyph |
| `--font-display` / `--font-sans` | ui-sans-serif, system-ui, sans-serif | type |
| `--radius-card` | 1rem | cards |
| `--container-site` | 76.5rem | head width |

Fixed brand colours (logos): tiles #36c5f0/#2eb67d/#e01e5a/#ecb22e, dots #f06a6a, wordmark #f45d48, leaf #22c55e.

## States and motion

- Marquee: `animation: botly-testimonial-marquee-right|left var(--loop) linear infinite`; each track moves by half
  its width (one list), so it loops seamlessly; the right-moving row starts at -50%, so at rest both rows show
  their first card at the left edge.
- Hover on a row: `animation-play-state: paused` for that row only.
- MarqueeMotion sets `data-marquee` on the root: `paused` while the section is off screen, `running` in view,
  `off` with reduced motion or in automated browsers (rows stop at their start position).
- Reveal: badge and title `data-enter` + `reveal.rise` (opacity 0.8s, translate 0.9s, cubic-bezier(0.22,1,0.36,1)).
- `prefers-reduced-motion`: no animation, the copies hide and each row scrolls sideways (`overflow-x-auto`).
  Without JavaScript the rows still run on CSS.

## Assets

No image files. Avatars are optional `photo` URLs (64 × 64 shown, `object-cover`, eager in the readable lists and
lazy in the copies); the template passes free Unsplash portraits (credits in PHOTO-CREDITS.md). Without a photo a
neutral `--color-line` circle shows. Brand glyphs are inline SVG.

## Responsive

- Under 810px: 60px top padding, title 2.25rem, 30px to the rows, rows start 1.25rem in; cards keep 420px and
  run off the edge.
- From 810px: 130px top padding, title 3rem, 5rem to the rows, rows start at the viewport edge.
