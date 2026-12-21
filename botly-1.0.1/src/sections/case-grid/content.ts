/** One case-study card. */
export interface CaseCard {
  /** Link to the case study. */
  href: string;
  title: string;
  excerpt: string;
  /** Square artwork URL; without it the card shows a neutral tinted slot. */
  image?: string;
  imageAlt?: string;
}

/** Sample cards used when no `cases` are passed. */
export const sampleCases: CaseCard[] = [
  {
    href: '#',
    title: 'How a Small Shop Doubled Its Repeat Orders',
    excerpt: 'A simple win-back flow brought quiet customers back within one season.',
  },
  {
    href: '#',
    title: 'Cutting Response Times With Lead Routing',
    excerpt: 'Every new lead now reaches the right person within five minutes.',
  },
  {
    href: '#',
    title: 'One Team, Four Channels, One Calendar',
    excerpt: 'How a busy studio planned email, social and ads from a single view.',
  },
];
