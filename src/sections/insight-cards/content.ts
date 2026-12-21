/** Sample copy and item types for the insight (blog teaser) cards. */

export interface InsightPost {
  title: string;
  text: string;
  /** Date as shown in the pill. */
  date: string;
  /** Machine-readable date for <time datetime>. */
  dateTime: string;
  href: string;
  /** Cover image URL (shown at 344×240). Without it a neutral tinted slot shows. */
  cover?: string;
  /** Alt text for the cover. */
  coverAlt?: string;
}

export const defaultEyebrow = 'Our Blog';

export const defaultTitle = ['Read Fresh Ideas and', 'Growth Tips From Us'];

export const defaultCta = { label: 'Start Your 14-Day Trial', href: '/#contact' };

export const defaultPosts: InsightPost[] = [
  {
    title: 'Making Marketing Automation Work for You',
    text: 'See how simple triggers turn scattered tasks into one calm, steady routine.',
    date: '20 Jan, 2024',
    dateTime: '2024-01-20',
    href: '/blog/making-marketing-automation-work',
  },
  {
    title: 'Five Workflows Every Small Team Needs',
    text: 'Start with these ready flows and save hours on follow-ups every single week.',
    date: '20 Jan, 2024',
    dateTime: '2024-01-20',
    href: '/blog/email-flows-that-convert',
  },
  {
    title: 'Turning Cold Leads Into Loyal Customers',
    text: 'Learn how timely, personal touches warm up leads and bring them back.',
    date: '20 Jan, 2024',
    dateTime: '2024-01-20',
    href: '/blog/ai-agents-and-lead-scoring',
  },
];
