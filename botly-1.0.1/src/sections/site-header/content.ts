/** Types and sample content for the header. Pass your own from the page (the template passes src/data/site.ts `header`). */

export interface Link {
  label: string;
  href: string;
}

/** The "All Pages" menu: a label and one to three columns of links (any length). */
export interface PagesMenu {
  label: string;
  columns: Link[][];
}

export const defaultMenu: PagesMenu = {
  label: 'All Pages',
  columns: [
    [
      { label: 'Homepage', href: '/' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Contact', href: '/#contact' },
    ],
    [
      { label: 'Case Studies', href: '/case-study' },
      { label: 'Case Study Details', href: '/case-study' },
    ],
    [
      { label: 'Blog', href: '/blog' },
      { label: 'Blog Details', href: '/blog' },
    ],
  ],
};

export const defaultLinks: Link[] = [
  { label: 'Core Features', href: '/#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/#contact' },
];

export const defaultCta: Link = { label: 'Start Free Trial', href: '/#contact' };
