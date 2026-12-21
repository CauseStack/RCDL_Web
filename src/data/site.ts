export const site = {
  name: 'Ravi Chettu Dibba Lanka',
  shortName: 'RCDL',
  tagline: 'Together we grow. Together we give.',
  description:
    'Meet the people and farm products of Ravi Chettu Dibba Lanka, follow community work and support village needs.',
  locale: 'en',
  themeColor: '#f7f3ea',
  ogImage: '/og-default.png' as string | null,
  smoothScroll: true,
  email: 'hello@example.org',
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const header = {
  homeHref: '/',
  menu: {
    label: 'Explore',
    columns: [[
      { label: 'Our work', href: '/#work' },
      { label: 'Village products', href: '/products/' },
      { label: 'Support', href: '/support/' },
      { label: 'About', href: '/about/' },
    ]],
  },
  links: [
    { label: 'Our work', href: '/#work' },
    { label: 'Village products', href: '/products/' },
    { label: 'Support', href: '/support/' },
    { label: 'About', href: '/about/' },
  ] satisfies NavLink[],
  cta: { label: 'Donate', href: '/support/#donate' } satisfies NavLink,
};

export const footer = {
  blurb:
    'A community home for village stories, local farm products and support for shared needs.',
  email: site.email,
  columns: [
    {
      title: 'Explore',
      links: [
        { label: 'Our work', href: '/#work' },
        { label: 'Village products', href: '/products/' },
        { label: 'Support', href: '/support/' },
        { label: 'About', href: '/about/' },
      ],
    },
  ],
  copyright: `Copyright © ${new Date().getFullYear()} Ravi Chettu Dibba Lanka.`,
};
