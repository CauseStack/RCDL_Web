/** One post card in the grid. */
export interface GridPost {
  /** Link to the article. */
  href: string;
  /** Publish date as shown, e.g. "20 Jan, 2024". */
  date: string;
  title: string;
  excerpt: string;
  /** Cover photo URL; without it the card shows a neutral tinted slot. */
  image?: string;
  imageAlt?: string;
}

/** Sample posts used when no `posts` are passed. */
export const samplePosts: GridPost[] = [
  {
    href: '#',
    date: '20 Jan, 2024',
    title: 'Writing Welcome Emails People Open',
    excerpt: 'Three short rules for a first email that sets the tone for everything after it.',
  },
  {
    href: '#',
    date: '20 Jan, 2024',
    title: 'Reading Your Campaign Reports Faster',
    excerpt: 'The five numbers worth checking every Monday, and the ones you can skip.',
  },
];
