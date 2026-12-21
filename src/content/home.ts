// Home page copy: one export per section, in page order. Photos come from src/data/photos.ts.
import type { ComponentProps } from 'astro/types';
import { covers, people, unsplash } from '../data/photos';
import type ContactSplit from '../sections/contact-split/ContactSplit.astro';
import type HeroDashboard from '../sections/hero-dashboard/HeroDashboard.astro';
import type InsightCards from '../sections/insight-cards/InsightCards.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';
import type ProblemCards from '../sections/problem-cards/ProblemCards.astro';
import type SolutionGrid from '../sections/solution-grid/SolutionGrid.astro';
import type SolutionRows from '../sections/solution-rows/SolutionRows.astro';
import type TestimonialMarquee from '../sections/testimonial-marquee/TestimonialMarquee.astro';
import { defaultTestimonials } from '../sections/testimonial-marquee/content';
import { posts } from './blog';

/** Avatars on the dashboard mockup's campaign board (three per card). */
const boardAvatars = [people.curly, people.glasses, people.beard, people.tee, people.denim, people.bald, people.navy, people.chin, people.suit].map(
  (photo) => unsplash(photo.id, 96, 96),
);

/** Home page: dashboard hero. */
export const hero = {
  headingLevel: 'h1',
  badge: 'Introducing Botly',
  title: ['Streamline Your Marketing Pipeline', 'and Multiply Sales Outcomes'],
  text: 'Plan, launch and measure each campaign from one calm workspace, with smart triggers, lead scoring and reports that update on their own.',
  primary: { label: 'Start Your 14-Day Trial', href: '/#contact' },
  secondary: { label: 'Schedule a Demo', href: '/#contact' },
  avatars: boardAvatars,
} satisfies ComponentProps<typeof HeroDashboard>;

/** Home page: problem cards. */
export const problem = {
  id: 'features',
  badge: 'The Challenge',
  title: ['One Smart Platform for', 'Hands-Free Marketing'],
  features: [
    {
      icon: 'insight',
      title: 'Clear Data Insights',
      text: 'Botly gathers useful signals from every channel your team runs, from website visits and form fills to email opens, replies and clicks.',
    },
    {
      icon: 'rocket',
      title: 'Grow Revenue',
      text: 'Higher revenue comes from smarter targeting, faster follow-ups and steady improvements made across every single stage of the funnel.',
    },
    {
      icon: 'megaphone',
      title: 'Hands-Off Campaigns',
      text: 'The main aim of automating your marketing is to save precious time, lift the quality of each touchpoint and win far better results overall.',
    },
  ],
  avatars: [people.curly, people.glasses, people.beard, people.tee, people.denim, people.bald, people.navy, people.chin, people.suit].map((photo) =>
    unsplash(photo.id, 96, 96),
  ),
} satisfies ComponentProps<typeof ProblemCards>;

/** Home page: solution grid. */
export const solutionGrid = {
  id: 'solutions',
  badge: 'Our Solution',
  title: ['Grow Your Marketing', 'Without Extra Effort'],
  cards: [
    { title: 'Email Campaigns', text: 'Send tailored emails to each lead and customer, fully on autopilot.' },
    { title: 'Lead Tracking', text: 'Botly helps your team capture, score and nurture new leads with far less manual effort.' },
    { title: 'CRM Connection', text: 'Link the CRM you already use and keep customer data in sync.' },
    { title: 'Social Media Scheduling', text: 'Plan, schedule and publish posts to every one of your social channels from a single shared calendar.' },
  ],
  /** Lead pill (3), client pill (4), client rows (3). */
  avatars: [
    people.chin,
    people.tee,
    people.bald,
    people.curly,
    people.glasses,
    people.beard,
    people.navy,
    people.blueShirt,
    people.suit,
    people.denim,
  ].map((photo) => unsplash(photo.id, 96, 96)),
} satisfies ComponentProps<typeof SolutionGrid>;

/** Home page: solution rows. */
export const solutionRows = {
  id: 'workflows',
  badge: 'How It Works',
  title: ['Scale Every Campaign', 'With Less Effort'],
  rows: [
    {
      title: 'Social Publishing Planner',
      text: 'Keep your audience engaged and guide every lead smoothly through the funnel with timely, relevant posts.',
      points: ['Build automated email sequences', 'Tailor every message to its reader', 'Clear reports show which posts work'],
      mockup: 'posts',
    },
    {
      title: 'Lead Scoring Workflows',
      text: 'Botly gives every lead a numeric score based on how they engage with you, such as opening emails or clicking links.',
      points: [
        'See which of your marketing channels bring in the largest share of your new leads.',
        'Focus your time on the leads that are most likely to turn into paying customers.',
        'Trigger follow-up emails automatically',
      ],
      mockup: 'revenue',
    },
    {
      title: 'Smarter Campaign Tuning',
      text: 'Any update made in one tool shows up in the other within seconds, so every single team works from the same data.',
      points: [
        'Live two-way sync keeps every customer record consistent and accurate.',
        'Segment your email lists using the CRM details you already hold on each and every contact.',
        'When a lead clicks a link in your email, Botly can open a follow-up task in your CRM.',
      ],
      mockup: 'clients',
    },
    {
      title: 'Hands-Free Task Creation',
      text: 'Plan and publish posts across all of your social media channels at the very moments your audience is most active.',
      points: ['Publish to every one of your social channels at once', 'Listening tools follow the conversations that matter', 'Measure how well each social campaign performs.'],
      mockup: 'task',
    },
  ],
  /** Post pill (3), client rows (3), task card (3). */
  avatars: [people.navyTee, people.crossed, people.whiteShirt, people.blueShirt, people.suit, people.denim, people.darrell, people.beard, people.bald].map((photo) =>
    unsplash(photo.id, 96, 96),
  ),
} satisfies ComponentProps<typeof SolutionRows>;

/** Home page: pricing plans. */
export const pricing = {
  id: 'pricing',
  eyebrow: 'Our Pricing',
  title: ['Pick the Best Plan for', 'Your Whole Company'],
} satisfies ComponentProps<typeof PricingPlans>;

/** Avatar per card, in the order of the sample testimonials (men only; sample names, not the people shown). */
const avatars = [people.darrell, people.crossed, people.denim, people.navyTee, people.tee, people.glasses, people.curly, people.beard];

/** Home page: testimonial marquee. */
export const testimonials = {
  id: 'testimonials',
  eyebrow: 'Customer Love',
  title: ['Hear What Our Clients', 'Have to Say About Us'],
  testimonials: defaultTestimonials.map((item, i) => {
    const avatar = avatars[i % avatars.length]!;
    return { ...item, photo: unsplash(avatar.id, 128, 128), photoAlt: avatar.alt };
  }),
} satisfies ComponentProps<typeof TestimonialMarquee>;

/** Cover per card, in the original design's order (rocket, phone, figures). */
const cardCovers = [covers.rocket, covers.phoneGradient, covers.figures];

/** Turns "19 Dec, 2023" into "2023-12-19" for <time datetime>. */
function isoDate(date: string): string {
  const parsed = new Date(date.replace(',', ''));
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
}

/** Home page (and case-study pages): the three latest blog posts as insight cards. */
export const insights = {
  id: 'insights',
  eyebrow: 'Our Blog',
  title: ['Read Fresh Ideas and', 'Growth Tips From Us'],
  posts: posts.slice(0, 3).map((post, i) => {
    const cover = cardCovers[i % cardCovers.length]!;
    return {
      title: post.title,
      text: post.excerpt,
      date: post.date,
      dateTime: isoDate(post.date),
      href: `/blog/${post.slug}`,
      cover: unsplash(cover.id, 688, 480),
      coverAlt: cover.alt,
    };
  }),
  cta: { label: 'Start Your 14-Day Trial', href: '/#contact' },
} satisfies ComponentProps<typeof InsightCards>;

// Contact page: contact split copy (ContactSplit section). No `action`: the form runs in demo mode.

export const contact = {
  badge: 'Reach Us',
  title: 'Talk With Us',
  card: {
    title: ['Our goal is to back every', 'growing business.'],
    lead: 'See how Botly can lighten your workload',
    points: [
      'Check which plans include CRM sync and which extra features come bundled with each one.',
      'Each plan sets its own cap on how many contacts or leads you are able to keep on file.',
      'Learn what you can automate with workflows, from welcome series to lead nurture paths',
      'Ask how our team can help you plan, build and launch your very first automated flows',
    ],
    emailLabel: 'Email Us Here',
    email: 'hello@example.com',
  },
  fields: [
    { name: 'first-name', label: 'Given Name', type: 'text', placeholder: 'Enter first name', required: true, autocomplete: 'given-name', half: true },
    { name: 'last-name', label: 'Family Name', type: 'text', placeholder: 'Enter last name', required: true, autocomplete: 'family-name', half: true },
    { name: 'email', label: 'Work Email', type: 'email', placeholder: 'name@company.com', required: true, autocomplete: 'email' },
    { name: 'subject', label: 'Topic', type: 'text', required: true },
    { name: 'message', label: 'Your Message', type: 'textarea' },
  ],
  submitLabel: 'Send your note',
} satisfies ComponentProps<typeof ContactSplit>;
