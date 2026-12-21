/** A post shown in the featured card. */
export interface FeaturedPost {
  /** Link to the article. */
  href: string;
  /** Publish date as shown, e.g. "19 Dec, 2023". */
  date: string;
  title: string;
  excerpt: string;
  /** Cover photo URL; without it the card shows a neutral tinted slot. */
  image?: string;
  imageAlt?: string;
}

/** Sample post used when no `post` is passed. */
export const samplePost: FeaturedPost = {
  href: '#',
  date: '19 Dec, 2023',
  title: 'How Small Teams Plan a Month of Campaigns',
  excerpt: 'A short look at the routines that keep launches calm, on time and easy to measure.',
  imageAlt: '',
};
