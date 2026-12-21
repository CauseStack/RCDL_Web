# Botly: Astro template

Botly is a soft, pastel Astro 7 + Tailwind CSS v4 template for a marketing-automation SaaS: a landing
page with a dashboard hero, product mockups built in HTML and SVG, pricing, testimonials, a blog, case
studies and a contact form. Every section can also be installed on its own.

- Astro 7.4.13, static output, TypeScript strict
- Tailwind CSS v4 utility classes only, theme tokens in `src/styles/theme.css` (`@theme static`)
- React islands (`@astrojs/react`) for the menu, drawer, accordion, billing switch, marquees, the form
  and scroll motion; all content is server-rendered and readable without JavaScript
- Geist (headings) and Inter (body) from npm, bundled into the build
- Smooth scrolling with Lenis (switch in `src/data/site.ts`), off with reduced motion

## Pages

| Route | Page |
| --- | --- |
| `/` | Landing page: hero, logos, features, solutions, workflows, pricing, testimonials, blog teaser, contact form, FAQ |
| `/pricing` | Plans with a monthly/yearly switch, plan comparison, FAQ |
| `/blog`, `/blog/<slug>` | Featured post, post grid, article pages (9 sample posts) |
| `/case-study`, `/case-study/<slug>` | Case-study grid and story pages (9 sample studies) |
| `/404` | Not-found page |

Every page ends with the "Join Botly" call to action and the footer (`src/layouts/SiteLayout.astro`).

## Requirements

- Node.js >=22.23.4
- pnpm 11 (`packageManager` is pinned to `pnpm@11.22.0`; run `corepack enable` once)

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm check` | Type-check `.astro` and `.ts` files |
| `pnpm build` | Type-check, then build the static site into `dist/` |
| `pnpm preview` | Serve the built `dist/` locally |

## Customize your site

| To change | Edit |
| --- | --- |
| Brand name, tagline, description, email, social image, smooth scrolling | `src/data/site.ts` (`site`) |
| Header menu, links and button | `src/data/site.ts` (`header`) |
| Footer blurb, link columns, legal links, large wordmark | `src/data/site.ts` (`footer`) |
| Colours, fonts, radii, content width | `src/styles/theme.css` (one `@theme static` block; keep the names, change the values) |
| Home page copy (one export per section) | `src/content/home.ts` |
| Logo strip, FAQ, "Join Botly" call to action, integration pills | `src/content/shared.ts` |
| Pricing page copy, plans and comparison | `src/content/pricing.ts` |
| Blog posts (cards and article pages) | `src/content/blog.ts` (`posts`) |
| Case studies (cards and story pages) | `src/content/case-studies.ts` (`caseStudies`) |
| 404 copy | `src/content/not-found.ts` |
| Photos | `src/data/photos.ts` (one place for every photo id) |
| Logo mark | `src/sections/site-header/Logo.astro` and the footer's copy |

Pages only import sections and spread the content (`<HeroDashboard {...hero} />`); they hold no
design values. Multi-line headings are arrays, one item per line.

The contact form runs in demo mode: it validates in the browser and shows a thank-you message, but
sends nothing. Pass an `action` URL to the contact section to post it to your form backend.

## Sections

Each folder in `src/sections/` is one section: an `.astro` entry component, its `content.ts` sample copy,
small parts, React islands (`*.tsx` with `use-*.ts` hooks), a `section.json` marker and a `DESIGN.md`
spec. Sections:

- take all copy, links and images as props with sample defaults, so `<PricingPlans />` renders alone;
- import only files from their own folder, so a folder can be copied into another Astro + Tailwind v4
  project (sections with islands need `@astrojs/react`, `react` and `react-dom`);
- read tokens with built-in fallbacks (`bg-(--color-surface,#f4f5f8)`), so they look right without this
  template's `theme.css` and adopt yours when you define the same names;
- show content without JavaScript and stay still with reduced motion.

## Photos

The sample pages hotlink free photos from Unsplash (`images.unsplash.com`); no photo file ships in this
project. Credits, the Unsplash License link and the non-endorsement statement are in `PHOTO-CREDITS.md`.
The people shown are not the people named on the pages. To replace a photo, change its id in
`src/data/photos.ts` or pass your own image URL to the section prop. Without a photo, a section shows a
neutral photo slot.

## Sample content

All names, companies, quotes, logos, app names, figures and articles are fictional samples. Replace
them before you publish. Brand marks in the logo strip, testimonials and integration pills are original
drawings for invented names.

## Licences

See `LICENSES.md` for the template, fonts and build tooling, and `PHOTO-CREDITS.md` for the photos.
