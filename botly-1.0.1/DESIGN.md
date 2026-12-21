# Botly — design spec

Botly is a light marketing-automation SaaS template (Astro 7, Tailwind CSS v4 utilities, React islands): a white page, soft peach-to-lilac pastel panels with very large radii, grey-tinted cards, near-black ink, dark gradient pill buttons, one indigo accent, and product dashboards drawn in HTML/SVG. Every value below is read from `src/styles/theme.css`, `src/styles/global.css`, `src/layouts/*.astro`, `src/data/*.ts`, `src/pages/**` and the 23 sections in `src/sections/*/` (each has its own `DESIGN.md` with full measurements). Sizes are rem with 1rem = 16px unless written in px.

## How the styling is built

- `global.css` imports `tailwindcss`, `@fontsource-variable/geist`, `@fontsource-variable/inter`, `lenis/dist/lenis.css` and `theme.css`, excludes the DESIGN.md/README.md/.aymu files from Tailwind's source scan, then a base layer: `html` gets `--color-bg`, `--color-ink`, `--font-sans`, `-webkit-text-size-adjust: 100%`, `text-rendering: optimizeLegibility`; `body` gets `min-height: 100dvh` and `overflow-x: clip`.
- `theme.css` is one `@theme static` block: each token is a Tailwind utility (`bg-surface`, `text-ink-muted`, `rounded-card`, `font-display` …) and a `:root` custom property.
- Sections are self-contained and use Tailwind utilities only. Every token is read with its value as fallback (`text-(--color-ink,#090c1c)`, `rounded-(--radius-panel,6rem)`, `max-w-(--container-site,76.5rem)`), so a section renders the same when copied into another Tailwind v4 project. Exact sizes are arbitrary values (`pt-[130px]`); multi-stop backgrounds are arbitrary properties; tone and motion variants are literal class strings in `buttons.ts`, `motion.ts` or `reveal.ts` next to the component.
- React islands: `SectionMotion.tsx` in every section except the header (scroll and load reveals), `PagesMenu.tsx` and `MobileMenu.tsx` (header), `DashboardLift.tsx` (hero), `BillingToggle.tsx` (pricing), `Accordion.tsx` (FAQ), `Form.tsx` (contact), `MarqueeMotion.tsx` (testimonials); logic sits in `use-*.ts` hooks. Markup stays server-rendered; state is written as data attributes (`data-enter`, `data-open`, `data-billing`, `data-expanded`, `data-marquee`, `data-lift`) that Tailwind variants read.
- Pages carry no design values: they pass content from `src/content/*.ts` into sections. `SiteLayout.astro` renders the header, the page sections, `cta-dashboard` (unless `cta={false}`) and the footer inside `BaseLayout.astro`.
- Global rules: `:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }`; `::selection` is `color-mix(in srgb, var(--color-accent) 22%, transparent)` over `--color-ink` text.

## Layout grid and content width

- One container token: `--container-site: 76.5rem` (1224px). Sections centre a box with `max-w-(--container-site,76.5rem)` and `mx-auto`; the side gutter comes from section padding: `px-5` (20px) in most sections, `px-6` (24px) on blog and case grids; pricing, insight cards and compare table use 1.25rem, 1.5rem from 810px and 0 from 1272px; the hero column drops its `px-5` from 1264px.
- Header row: `max-w-[1284px]` with `px-[30px]` (1224px content at 1440), `px-5` below 810px.
- Pastel panels sit inside a narrow outer inset: hero panel `top 30px`, `left 20px`, `w-[97%]`; problem cards `px-5`; CTA and footer `p-5` / `px-5 py-5`; integration pills `px-3.5`; case and post heroes `inset-x-5`. Below 810px the inset is 8px (`px-2`, `inset-x-2`) or 10px (`px-2.5` on CTA and footer).
- Narrower boxes as written: hero lead `max-w-[723px]`; CTA paragraph `640px`; section titles `36rem`; case-hero intro `37.625rem`; post title `62.75rem`; hero covers `63.5rem`; CTA dashboard `1165px`; 404 text `636px`; footer brand block `332px`.
- Grids: problem cards 3 × 392px columns, `gap-6`; solution grid bento of 3 columns (`gap-x-6`) with the CRM card `col-span-2` and the apps card `row-span-2`; solution rows text `486px` + media `443px`, `px-[72px] py-24`; pricing and insight cards 3 equal columns from 810px, gap 1.5rem; case grid 3 / 2 / 1 columns (`gap-6`); blog grid 2 columns; blog featured card `minmax(0,682px) minmax(0,1fr)`, `gap-10`; contact cards `502px` + `685px`, `gap-6`; compare table 4 equal columns.
- Page shell (`BaseLayout.astro`): `body` is `flex min-h-dvh flex-col antialiased`; `main#main` is `flex-1 outline-none` with `tabindex="-1"` between the `header` and `footer` slots. The skip link is `sr-only` until focused, then fixed at top/left `0.75rem`, `z-50`, `rounded-pill`, `bg-accent`, `text-accent-ink`, `px-4 py-2`, semibold.

## Breakpoints

| Name | Query | What changes |
| --- | --- | --- |
| phone | `max-[809px]` (86 uses) | single columns, 30px panel radius, 36px titles, stacked buttons, smaller paddings, 8–10px panel insets |
| tablet | `min-[810px]` (86 uses) | desktop paddings (`130px` section tops), 3-column cards, compare table replaces per-plan lists, title lines break as authored |
| lg | `lg` = `min-width: 1024px` | header switches from burger and drawer to the 3-column `1fr auto 1fr` bar with the centred nav |
| 1200 | `min-[1200px]` / `max-[1199px]` | header nav gap 32px (27px below); footer panel side padding 108px; contact cards side by side (stacked below); case grid 3 columns |
| 1264 | `min-[1264px]` | hero content column loses its side padding |
| 1272 | `min-[1272px]` | pricing, insight cards and compare table containers lose their side padding |

## Type scale

- `--font-display`: `"Geist Variable", ui-sans-serif, system-ui, sans-serif` (headings, prices, wordmarks).
- `--font-sans`: `"Inter Variable", ui-sans-serif, system-ui, sans-serif` (body, labels, buttons, mockups).
- `--font-mono`: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`. Both families are variable fonts from `@fontsource-variable`; the code uses weights 400, 500, 600 and 700.

| Role | Family | Size (phone) | Weight | Line height | Tracking | Where |
| --- | --- | --- | --- | --- | --- | --- |
| CTA title | display | 72px (36px) | 500 | 82.8px (41.4px) | -2.5px | cta-dashboard |
| 404 title | display | 4.5rem (2.25rem) | 500 | 1.15 | -2.5px | not-found |
| Hero / page title | display | 64px = 4rem (36px) | 500 | 1.2 | -4px (-2px) | hero-dashboard, problem-cards, page-title, blog-featured, case-hero, post-hero, contact-split, pricing h1 |
| Section title | display | 3rem (2.25rem) | 500 | 1.3 | -2.2px | solution grid/rows (48px / 62.4px), pricing h2, testimonials, insights, FAQ, compare table; integration pills -1px |
| Row / card heading | display | 2.25rem | 500 | 1.3 | -1.5px | solution-rows row title, contact card, blog featured post title, blog-grid title, case prose `lg` heading |
| Card title | display | 1.5rem | 500 | 1.5 | -1px | problem and solution columns (24px / 36px), insight and blog cards, compare mobile plan, blog prose heading, quote |
| Price | display | 2.25rem | 500 | 1.3 | -1.5px | pricing |
| Lead | sans | 1.25rem (20px) | 400 | 34px | -0.3px | hero, CTA, case-hero intro, logo caption |
| Body large | sans | 1.125rem | 400–500 | 1.7 | -0.3px | solution-row text, article prose, form labels and inputs, compare labels, plan name |
| Body | sans | 1rem | 400 | 1.7 | -0.3px | card text, FAQ answer, quotes, footer links |
| Question / group | sans | 1.25rem | 500 | 1.7 | -0.3px | FAQ question (`#333333`), compare group and plan headers, pill names (400) |
| Badge / button | sans | 1rem | 500 | 1.7 (27.2px) | -0.3px | every badge, pill button and nav link (nav 400) |
| Small | sans | 0.875rem | 400–500 | 1.7 | -0.3px | date pills, switch labels, discount pill, form status (1.6) |
| Logo wordmark | display | 29.88px header, 32.79px footer | 500 | 1 | -0.04em | Logo.astro |
| Giant wordmark | display | 473 SVG units, `textLength` 1229 | 700 | — | — | footer |
| Mockup text | sans | 14–24 canvas px, values 44 | 400–600 | 1.4 | normal to -0.04em | dashboard and mock frames |

Article body and blog excerpts use the softened ink `color-mix(ink 82%, white)`; pricing switch labels and insight text use `#333333`.

## Spacing rhythm and section padding

| Section | Phone (≤809px) top / bottom | From 810px top / bottom |
| --- | --- | --- |
| site-header | row `h-20` (80px) | row 84px; from 1024px `mt-[18px]`, `h-[72px]`, `pt-1.5` (90px) |
| hero-dashboard | `pt-2 pb-[60px]`, column `pt-[39px]` | `pt-[30px] pb-[117px]`, column `pt-[87px]` |
| logo-strip | 0 / 30px | 0 / 160px |
| problem-cards (panel) | `pt-[60px] pb-[82px]` | `pt-[130px] pb-[157px]` |
| solution-grid | 60px / 0 | 130px / 65px |
| solution-rows | 30px / 0 | 65px / 0 |
| pricing-plans, testimonial-marquee, compare-table | 60px / 0 | 130px / 0 |
| insight-cards | 60px / 60px | 130px / 130px |
| contact-split | `pt-14` / 0 | 130px / 0 |
| faq-accordion | 30px / 60px | 65px / 120px |
| cta-dashboard | `px-2.5 py-5`, panel `pt-[45px]` | `p-5`, panel `h-[780px]`, `pt-[90px]` |
| site-footer | panel `pt-[30px]`, `px-5` | panel `pt-20`, `px-[30px]` (`px-[108px]` from 1200px) |
| page-title | `pt-14 pb-[30px]` | `py-[123px]` |
| blog-featured / blog-grid | 60px / 31px; 0 / 62px | 123px / 48px; 0 / 131px |
| case-hero / post-hero | 60px / 30px; 60px / 41px | 117px / 90px; 117px / 56px |
| case-grid / article-prose | 0 / 64px; 0 / 61px | 0 / 64px; 0 / 130px |
| integration-pills (panel) | 60px / 60px | 130px / 119px |
| not-found | 26px / 60px | 130px / 130px |

Recurring gaps: badge → title `mt-8` (32px) everywhere; title → lead `15px`; lead → buttons `30px`; buttons `gap-4`; title → content `117px` (hero dashboard, problem, solution grid), `5rem` (pricing, testimonials, insights, FAQ), `82px` (contact), shrinking to 30–60px on phones; cards `gap-6` (24px); FAQ cards 18px; marquee rows 27px; prose blocks `mt-[30px]`.

## Colour roles

| Token | Value | Role |
| --- | --- | --- |
| `--color-bg` | `#ffffff` | page, header, drawer, white badges and light buttons, input fill |
| `--color-ink` | `#090c1c` | headings, labels, prices; backdrop tint at 32% |
| `--color-ink-muted` | `#484d67` | body copy, answers, footer links |
| `--color-ink-soft` | `#7c8094` | captions inside the mockups |
| `--color-surface` | `#f4f5f8` | cards on white (solution, pricing, insights, case and blog cards), light-button hover |
| `--color-surface-2` | `#f8f9fb` | lighter cards: testimonials, FAQ, contact form, mockup cards |
| `--color-line` | `#eaedf0` | row dividers, form-field borders, empty image slots |
| `--color-panel-from` / `--color-panel-to` | `#fdece6` / `#f9e9fd` | pastel panels (hero, problem, CTA, footer, case/post heroes) |
| `--color-chip-from` / `--color-chip-to` | `#eef3fc` / `#ffecf3` | gradient badges, date pills, contact info card |
| `--color-accent` | `#4f46e5` | logo blades, hover text, pricing switch, focus outline |
| `--color-accent-ink` | `#ffffff` | text on accent and dark buttons |
| `--color-accent-2` | `#ff8600` | savings and discount pills |
| `--color-pink` | `#f2a5d9` | highlighted chart bar, gauge |
| `--color-btn-from` / `--color-btn-to` | `#4c5064` / `#07080e` | dark button gradient, footer wordmark gradient |

Derived colours in the code: panels `linear-gradient(-47deg, panel-from, panel-to)` (`200deg` in some mockups); badges `linear-gradient(297deg, chip-from, chip-to)` (`300deg` contact, `-55deg` date pills); buttons `linear-gradient(180deg, btn-from, btn-to)`, hover layer mixes them 70/30; featured plan `108.69deg` from `#f8f4f2` to panel-to; pricing switch `accent` mixed 75% with white; header menu panel `#151514`; invalid field border `#e5484d`; neutral avatar slots `linear-gradient(160deg,#eadcf4,#f6dfe6)`; mockup bars `linear-gradient(200deg,#fdbca4,pink 55%,#eba9f8)`. Invented brand marks keep fixed colours (see `logo-strip`, `testimonial-marquee`, `not-found`). `<meta name="theme-color">` is `#ffffff` (`site.themeColor`).

## Radii and shadows

| Token | Value | Used for |
| --- | --- | --- |
| `--radius-card` | `1rem` (16px) | cards, FAQ items, row cards, compare group bars, mockup frames |
| `--radius-panel` | `6rem` (96px) | pastel panels; footer and integration panels write `96px`; all drop to `30px` below 810px |
| `--radius-pill` | `999px` | skip link, burger focus shape |

Other radii as written: badges `32px`; pill buttons `28px` (contact submit `32px`); pricing switch `36px`; date pills `24px` / `rounded-3xl`; integration pills `56px`; header menu panel `10px`; covers `rounded-xl` (12px) and hero covers `20px`; inputs `rounded-2xl` (`rounded-lg` on phones); avatars `rounded-full`.

No shadows and no borders (owner rule): no section uses `box-shadow`, `shadow-*` or an outline ring on cards, frames, tiles, badges, pills, panels or menus. Surfaces separate by tone only: `--color-surface` / `--color-surface-2` cards on white, pastel gradient panels, white badges on panels, the dark `#151514` panel for the header menu. The only lines are form-field borders (`--color-line`, `#e5484d` when invalid), the testimonial quote divider (`border-t`), compare-table row dividers, mockup dividers and the focus outline.

## Component states

- **Pill buttons** (hero, CTA, case hero, header, 404): `h-[54px]`, `px-8`, radius 28px, 1rem/500. Dark tone: btn gradient, white text, `hover:brightness-125`; light tone: white, ink text, hover `--color-surface`. Hover rolls the label up one line while a copy rolls in (0.35s hero/CTA, 450ms header and 404, `cubic-bezier(0.22,1,0.36,1)`).
- **Pricing and insight buttons**: `h-[3.375rem]`, radius 28px; a flat layer fades in over the gradient (`opacity 0.4s ease`) and the label rolls up (`translate 0.4s`). Contact submit: `h-[55px]`, ink fill, hover `--color-btn-from` over 0.2s.
- **Links**: colour to accent (header) or ink (footer, email) on hover, `transition-colors duration-200`.
- **Inputs**: muted `--color-line` border, white fill, `h-[55px]`; focus 2px accent outline, offset 2px; `aria-invalid` turns the border `#e5484d`; `Form.tsx` focuses the first invalid field and writes a status line.
- **Billing switch**: 47 × 23px, knob 15px; `background-color 0.3s ease`, knob `translate 0.3s`; disabled without scripts (monthly prices show).
- **Header menu**: hover or click opens a dark panel that morphs from `clip-path: inset(0 32% 92% 32% round 10px)` to `inset(0 0 0 0 round 10px)` over 0.42s; links fade in after 100ms; it closes 160ms after the pointer leaves, on Escape, outside click or focus leaving. Drawer slides from the right over 400ms, max width `26rem`, locks page scroll.
- **FAQ accordion**: one open at a time; `grid-rows-[0fr]` ↔ `[1fr]` over 0.45s; the plus icon's vertical stroke scales to 0 over 0.35s.
- **Cards**: cover images scale on hover (`1.03` over 500ms on blog and case cards, `1.06` over 0.5s on insight cards).
- **Focus**: 2px accent outline, offset 3px (2px on inputs and FAQ, 4px on the blog featured title).

## Motion

- One easing curve: `cubic-bezier(0.22,1,0.36,1)`.
- Reveals (`reveal.ts`, `SectionMotion.tsx`): `rise` fades in from `translate-y-8` (2rem), `zoom` from `scale-94`, `fade` opacity only; opacity 0.8s, translate/scale 0.9s, 90ms per stagger step; triggered at 12% in view. Hero, problem, solution and CTA sections use `motion.ts` `enter.rise` (50px, 120ms stagger; hero 150ms + index × 150ms on load).
- Hero dashboard lifts from 50px low (no fade) with `translate 1s` once half is in view; case and post hero covers settle from `perspective(1200px) translateY(50px) rotateX(30deg)` over 1.1s after 0.35s.
- Testimonial marquee: two rows loop by half their width in `items × 444px ÷ 25px/s`, pause on hover and off screen.
- Smooth scrolling: Lenis (`smoothScroll: true` in `site.ts`, anchor offset `-96`), skipped for reduced motion and automated browsers; `html { scroll-behavior: smooth }` only with `prefers-reduced-motion: no-preference`.
- `prefers-reduced-motion: reduce` sets every animation and transition to `0.01ms`; reveal start states only exist once an island hydrates, so without scripts, with reduced motion or in automated browsers everything shows in place; the marquee stops and scrolls sideways.

## Responsive behaviour

- **≤809px**: header row 80px, CTA moves into the drawer; panels inset 8–10px with 30px radius; titles 36px; buttons stack; all card grids one column; solution rows stack with media first in rows 2 and 4; logos in a `repeat(2,140px)` grid; compare table becomes per-plan lists; contact form one column with 51px inputs; footer stacked and centred.
- **810–1023px**: desktop paddings and 3-column grids (case grid 2 columns, blog grid 2); header still uses the burger, row 84px.
- **≥1024px**: header becomes `1fr auto 1fr` with the centred nav and the "All Pages" menu.
- **≥1200px**: nav gap 32px; contact cards side by side; footer brand block left with columns right (`gap-[118px]`); case grid 3 columns.
- **≥1264 / 1272px**: containers drop their side padding at the 1224px content width.
- Dashboards and mockups are `@container` canvases with `--spacing: calc(100cqw / <canvas width>)`, so they scale with the column width (hero canvas 1224 × 704).

## Image treatment

- Product UI (dashboard, charts, gauge, boards, CRM, email and post mockups) is HTML and inline SVG inside `MockFrame.astro` / `Dashboard.astro` canvases; logos, app glyphs, feature icons, check marks, the quote mark, the pinwheel logo and the 404 robot are original inline SVG.
- Avatars: `rounded-full`, `object-cover`; 48px in mockups, 4rem in testimonials and the post author; without a photo a neutral slot shows (lavender gradient in mockups, `--color-line` circle in testimonials, tinted circle in post hero).
- Covers: `object-cover` in a tinted frame; insight `aspect 302/215` (`344/240` from 810px), radius 12px; blog featured 373px tall (215px phone); blog grid 340px (215px); case grid `aspect-square`, `rounded-xl`; case hero 550px (189px), post hero 500px (172px), both radius 20px. No masks or clip-paths on photos.
- Photos are hotlinked: `unsplash(id, w, h)` in `src/data/photos.ts` builds `images.unsplash.com/<id>?auto=format&fit=crop&w=&h=&q=80`. Sections take photos only as optional props and default to neutral slots; the sample pages pass them.

## Assets

`public/`: `favicon.svg` (the Botly pinwheel mark: six blades rotated 60° apart around (18,18) in a 36 × 36 viewBox, alternating `#4f46e5` and `#8480ed`, with a `#4f46e5` centre dot of radius 3), `og-default.png` (1200 × 630, rendered from the home hero; `site.ogImage`) and `robots.txt`. There is no `src/assets/` folder; `og-default.png` is the only shipped bitmap.

Photos (Unsplash License, credited in `PHOTO-CREDITS.md`, men only where people appear): 14 `people` portraits (avatars 96 × 96, testimonials and post authors 128 × 128), 7 `scenes` office photos, 8 `covers` without people (insights 688 × 480; blog featured 1364 × 746, blog grid 1104 × 680, post hero 2032 × 1000, with two scenes among the blog covers) and 9 `art` 3D renders for case studies (cards 688 × 688, case hero 2032 × 1100). Nine blog posts (`src/content/blog.ts`) and nine case studies (`src/content/case-studies.ts`).

Every page gets site-header first and cta-dashboard plus site-footer last (SiteLayout).

| Route | Sections in order | Images |
| --- | --- | --- |
| `/` | hero-dashboard, logo-strip, problem-cards, solution-grid, solution-rows, pricing-plans, testimonial-marquee, insight-cards, contact-split, faq-accordion | mockup avatars, testimonial portraits, insight covers |
| `/pricing` | pricing-plans (h1), compare-table, faq-accordion | none |
| `/blog` | blog-featured, blog-grid | blog covers |
| `/blog/<slug>` | post-hero, article-prose | author portrait, post cover |
| `/case-study` | page-title, case-grid | case art |
| `/case-study/<slug>` | case-hero, article-prose, integration-pills, testimonial-marquee, insight-cards | case art, testimonial portraits, insight covers |
| `/404` | not-found (noindex) | LostBot SVG |
