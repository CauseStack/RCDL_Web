# Pricing plans — design spec

Section `pricing-plans` of the Botly template. Entry `PricingPlans.astro`; helpers `PlanCard.astro` (one plan),
`BillingToggle.tsx` (React island) with its hook `use-billing-toggle.ts`, `SectionMotion.tsx` (React island) with
`use-section-motion.ts`, `reveal.ts` (reveal class strings) and `content.ts` (types `Plan`, `PlanPrice`,
`BillingLabels` and the three sample plans). Root `[data-section="botly-pricing-plans"]`. Tailwind utility classes
only; tokens are read with their fallback. Sizes in rem (1rem = 16px) unless stated.

## Structure

1. Root `section` (`group/plans`, `data-billing="monthly"`): white background, sans font, ink text, -0.3px tracking.
2. Container: centred, `max-w-(--container-site,76.5rem)`.
3. Head (centred column): badge `p` (prop `eyebrow`), title (`h2`, or `h1` via `headingLevel`), one `span.block`
   per line of the `title` array; then the switch row: "Monthly" label, `button role="switch"`
   (`data-billing-switch`, `aria-checked="true"` = monthly, `disabled` until the island hydrates) with a knob
   `span`, "Yearly" label and the orange savings pill (prop `billing.badge`, hidden when empty).
4. `ul` of three `PlanCard` `li` (`data-item="plan"`): name `h3`, text `p`, price `p` holding a monthly and a yearly
   `span` (amount + optional discount pill), unit line `p` (`billing.unit` + period per mode), the trial link
   (two stacked label copies, the second `aria-hidden`), the features label `p` and a `ul` of features, each with a
   20px check-circle SVG.
5. `<BillingToggle client:idle />` and `<SectionMotion client:idle />` are the last children (hidden marker spans).

## Measurements

| Element | Value |
| --- | --- |
| Section padding | top 60px, bottom 0; top 130px from 810px |
| Container side padding | 1.25rem; 1.5rem from 810px; 0 from 1272px |
| Badge | padding 0.375rem 1.25rem, radius 32px |
| Badge → title | 2rem (mt-8) |
| Title max width | 36rem (h2 only) |
| Title → switch row | 55px; 5rem from 810px |
| Switch | 47 × 23px, radius 36px, margin 0 0.75rem; knob 15px circle at top/left 0.25rem, moved 1.5rem right for monthly |
| Savings pill | height 1.75rem, padding-x 0.625rem, radius 30px, margin-left 0.625rem |
| Switch row → cards | 34px |
| Card grid | 1 column, gap 1.5rem; 3 equal columns from 810px |
| Card | padding 2rem 1.5rem, radius `--radius-card` 1rem |
| Name → text | 0.5rem; text → price 1.5rem; price → unit line 5px |
| Discount pill | height 1.75rem, padding-x 0.75rem, radius 24px, gap 0.5rem from the amount |
| Button | height 3.375rem, radius 28px, margin-top 2.5rem, full card width |
| Button → features label | 2.5rem; label → list 1rem; list gap 0.75rem |
| Check icon | 20px, top offset 3px, gap 0.75rem to the text |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Badge | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |
| Title h2 | `--font-display` | 2.25rem; 3rem from 810px | 500 | 1.3 | -2.2px |
| Title h1 | `--font-display` | 2.5rem; 4rem from 810px | 500 | 1.2 | -1.6px; -4px from 810px |
| Switch labels | `--font-sans` | 0.875rem | 500 | 1.7 | -0.3px, colour #333333 |
| Savings pill | `--font-display` | 0.875rem | 500 | 1.7 | -0.3px |
| Plan name / features label | `--font-sans` | 1.125rem | 500 | 1.7 | -0.3px |
| Plan text / features | `--font-sans` | 1rem | 400 | 1.7 | -0.3px |
| Price | `--font-display` | 2.25rem | 500 | 1.3 | -1.5px |
| Discount pill / unit line | `--font-sans` | 0.875rem | 500 / 400 | 1.7 | -0.3px |
| Button | `--font-sans` | 1rem | 500 | 1.7 | -0.3px |

## Tokens used

| Token | Fallback | Role |
| --- | --- | --- |
| `--color-bg` | #ffffff | page background, switch knob |
| `--color-ink` | #090c1c | headings, prices, unit line, check icons |
| `--color-ink-muted` | #484d67 | plan text, features, switch background for yearly |
| `--color-surface` | #f4f5f8 | plain plan cards |
| `--color-panel-to` | #f9e9fd | featured card gradient end (start #f8f4f2, 108.69deg) |
| `--color-chip-from` / `--color-chip-to` | #eef3fc / #ffecf3 | badge gradient (297deg) |
| `--color-accent` | #4f46e5 | switch (mixed 75% with white), focus outlines |
| `--color-accent-2` | #ff8600 | savings and discount pills |
| `--color-accent-ink` | #ffffff | pill and button text |
| `--color-btn-from` / `--color-btn-to` | #4c5064 / #07080e | button gradient (top to bottom); hover layer mixes them 70/30 |
| `--font-display` / `--font-sans` | ui-sans-serif, system-ui, sans-serif | type |
| `--radius-card` | 1rem | cards |
| `--container-site` | 76.5rem | container |

## States and motion

- Billing: the island toggles `data-billing` on the root between `monthly` and `yearly`
  (`group-data-[billing=yearly]/plans:` classes): yearly shows the yearly amounts (no discount pill in the samples),
  the `yearlyPeriod`, a `--color-ink-muted` switch and the knob at the left. `aria-checked` follows. Switch colour
  `transition: background-color 0.3s ease`; knob `translate 0.3s cubic-bezier(0.22,1,0.36,1)`.
- Button hover: a flat layer fades in over the gradient (`opacity 0.4s ease`) and the label rolls up by one line
  (`translate 0.4s cubic-bezier(0.22,1,0.36,1)`), showing the second copy.
- Focus-visible: 2px `--color-accent` outline, offset 3px, on the switch and buttons.
- Reveal: badge, title, switch row and each card carry `data-enter` + `reveal.rise` (from 2rem lower, opacity
  0.8s, translate 0.9s, cubic-bezier(0.22,1,0.36,1)); cards stagger 90ms (`data-stagger="plans"`).
- With scripts off the monthly prices show and the switch stays disabled. `prefers-reduced-motion` (and automated browsers):
  no reveal; `motion-reduce:` removes the switch, knob and button transitions.

## Assets

No image files. Check icons are inline SVG (circle r 8.25 and tick, stroke 1.25, `currentColor`).

## Responsive

- Under 810px: one card column, 60px top padding, 1.25rem side padding, title 2.25rem (h2) / 2.5rem (h1),
  55px from title to the switch row.
- From 810px: three columns, 130px top padding, 1.5rem side padding, title 3rem (h2) / 4rem (h1).
- From 1272px: no side padding (the 76.5rem container fits).
