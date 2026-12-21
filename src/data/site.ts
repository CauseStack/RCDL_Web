import content from '../generated/content.json';

const sheet = content.site;
const navigation = content.public.Navigation ?? [];

export const site = {
  name: sheet.public_name,
  villageName: sheet.village_name,
  motto: sheet.motto,
  description: `${sheet.village_name} - ${sheet.motto}`,
  locale: sheet.locale,
  themeColor: '#fdfcf8',
  ogImage: '/og-default.png' as string | null,
  smoothScroll: true,
  email: sheet.email,
};

export interface NavLink {
  label: string;
  href: string;
}

const headerLinks = navigation
  .filter(row => row.area === 'header' || row.area === 'both')
  .sort((a, b) => Number(a.display_order) - Number(b.display_order))
  .map(row => ({ label: row.label, href: row.destination_url }));

const footerLinks = navigation
  .filter(row => row.area === 'footer' || row.area === 'both')
  .sort((a, b) => Number(a.display_order) - Number(b.display_order))
  .map(row => ({ label: row.label, href: row.destination_url }));

export const header = {
  homeHref: '/',
  menu: {
    label: 'Explore',
    columns: [headerLinks],
  },
  links: headerLinks,
  cta: { label: sheet.donate_label, href: '/support/#donate' } satisfies NavLink,
};

export const footer = {
  blurb: `${sheet.village_name}: ${sheet.motto}`,
  email: sheet.email,
  columns: [{ title: 'Explore', links: footerLinks }],
  copyright: `Copyright © ${new Date().getFullYear()} ${sheet.public_name}.`,
};
