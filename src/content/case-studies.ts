// Case studies: the studies (cards on /case-study and pages at /case-study/<slug>), the index copy and the detail page props.
import type { ComponentProps } from 'astro/types';
import { type Photo, art, unsplash } from '../data/photos';
import type ArticleProse from '../sections/article-prose/ArticleProse.astro';
import type { Block } from '../sections/article-prose/content';
import type CaseGrid from '../sections/case-grid/CaseGrid.astro';
import type CaseHero from '../sections/case-hero/CaseHero.astro';
import type PageTitle from '../sections/page-title/PageTitle.astro';
import { sampleIntro, sampleQuote } from './blog';

// Case studies: the cards on /case-study and the pages at /case-study/<slug>.
// Company names are invented sample content. Every study shares one sample
// body with its company name filled in; replace `blocks` with real stories.

export interface CaseStudy {
  slug: string;
  /** Sample company the study is about. */
  company: string;
  /** Title on cards. */
  title: string;
  /** The same title split into its two desktop lines for the hero. */
  titleLines: string[];
  /** Card excerpt, also the hero intro. */
  excerpt: string;
  /** Square artwork on the card, also the hero cover. */
  art: Photo;
  /** Article body, in reading order. */
  blocks: Block[];
}

/** Sample case-study body for one company. */
function sampleBody(company: string): Block[] {
  return [
    { type: 'paragraph', text: sampleIntro },
    { type: 'heading', text: 'The Problem' },
    {
      type: 'paragraph',
      text: `${company}, a growing B2B software company, struggled to nurture and convert its new leads. Its manual follow-up process was slow, and many leads from paid campaigns never heard back from the sales team at all.`,
    },
    { type: 'heading', text: 'Our Approach' },
    {
      type: 'paragraph',
      text: `${company} rolled out Botly to organise its lead handling and run nurture sequences on autopilot. The team connected Botly to its CRM, so contact data stayed in sync and every lead could be tracked from the first click to the closed deal in one shared place.`,
    },
    { type: 'quote', text: sampleQuote },
    { type: 'heading', text: 'The Outcome' },
    {
      type: 'paragraph',
      text: `With Botly in place, ${company} saw clear gains in lead conversion and a far better view of its sales pipeline. Automated nurture sequences drove higher engagement and moved leads through the funnel faster than before. In short, automation helped ${company} grow revenue quarter after quarter and made its sales team noticeably more efficient in its daily work.`,
    },
    { type: 'heading', text: 'Takeaways' },
    {
      type: 'paragraph',
      text: 'Marketing automation is a practical skill that shapes how fast a team can grow, how well it serves customers and how calm its weeks feel. By setting up clear flows and improving them steadily, any team can save time, lower stress and reach its goals with less effort and more confidence. Start with one simple workflow this week and build from there to unlock the full potential of your marketing and your team.',
    },
  ];
}

/** Builds a case study with the shared body. */
function study(slug: string, company: string, titleLines: string[], excerpt: string, artwork: Photo): CaseStudy {
  return { slug, company, title: titleLines.join(' '), titleLines, excerpt, art: artwork, blocks: sampleBody(company) };
}

/** All case studies, in card order. */
export const caseStudies: CaseStudy[] = [
  study(
    'lumora-2500-leads',
    'Lumora',
    ['How Lumora Won 2500+ Leads', 'with Botly Flows'],
    'This full guide walks you through the first steps of setting up automated marketing.',
    art.coinsArrow,
  ),
  study(
    'northwind-sales-growth',
    'Northwind',
    ['How Northwind Grew Its Sales', 'by 50% in a Year'],
    'From setting clear automation goals to picking the right platform.',
    art.blueWave,
  ),
  study(
    'kestrel-lead-management',
    'Kestrel',
    ["Kestrel's Path to Simpler Lead", 'Management'],
    'Everything a small team needs to launch quickly and see results early.',
    art.shapes,
  ),
  study(
    'pebble-social-media',
    'Pebble',
    ["A Close Look at Pebble's Social", 'Media Setup'],
    'For owners of small brands who want their marketing to run more smoothly.',
    art.chatBubble,
  ),
  study(
    'orbit-labs-crm-sync',
    'Orbit Labs',
    ["Orbit Labs' Experience with CRM", 'Syncing'],
    'A look at the tools and habits that helped one team put automation to good use.',
    art.whiteObject,
  ),
  study(
    'tandem-revenue-growth',
    'Tandem Studio',
    ["Tandem Studio's Story of Steady", 'Revenue Growth'],
    'See how customer data, segments and dynamic content shaped every campaign.',
    art.coinsRibbon,
  ),
  study(
    'harbor-nurture-automation',
    'Harbor & Co.',
    ["Harbor & Co.'s Results with", 'Nurture Automation'],
    'How timed nurture emails turned quiet sign-ups into active, paying users.',
    art.violet,
  ),
  study(
    'brightpath-automated-workflows',
    'BrightPath',
    ["BrightPath's Experience with", 'Automated Workflows'],
    'A story that covers lead capture, steady nurturing and smarter customer segments.',
    art.cloudBall,
  ),
  study(
    'fjord-supply-analytics',
    'Fjord Supply',
    ['How Fjord Supply Put Analytics', 'to Work'],
    'Real examples, clear numbers and practical tips for reading reports with confidence.',
    art.balls,
  ),
];

/** Artwork URL for a case study at the given size. */
export function caseArt(item: CaseStudy, width: number, height: number): string {
  return unsplash(item.art.id, width, height);
}

// /case-study page copy: the case-study card grid.

export const caseGrid = {
  cases: caseStudies.map((item) => ({
    href: `/case-study/${item.slug}`,
    title: item.title,
    excerpt: item.excerpt,
    image: caseArt(item, 688, 688),
    imageAlt: item.art.alt,
  })),
} satisfies ComponentProps<typeof CaseGrid>;

// Case studies page title.

export const caseStudyTitle = {
  headingLevel: 'h1',
  badge: 'Success Stories',
  title: 'Client Stories',
} satisfies ComponentProps<typeof PageTitle>;

// /case-study/<slug> page copy, built from a study in case-studies.ts.

/** Props for the hero of one case study. */
export function caseHero(item: CaseStudy) {
  return {
    badge: 'Use Case',
    title: item.titleLines,
    text: item.excerpt,
    primary: { label: 'Start a free trial', href: '/#contact' },
    secondary: { label: 'Go Premium', href: '/pricing' },
    image: caseArt(item, 2032, 1100),
    imageAlt: item.art.alt,
  } satisfies ComponentProps<typeof CaseHero>;
}

/** Props for the body of one case study. */
export function caseBody(item: CaseStudy) {
  return { blocks: item.blocks, headingSize: 'lg' } satisfies ComponentProps<typeof ArticleProse>;
}
