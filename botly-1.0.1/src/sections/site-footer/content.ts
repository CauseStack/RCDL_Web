/** Types and sample content for the footer. Pass your own from the page (the template passes src/data/site.ts `footer`). */

export interface Link {
  label: string;
  href: string;
}

export interface LinkColumn {
  title: string;
  links: Link[];
}

export const defaultBlurb = 'Run every campaign on autopilot from one calm, connected marketing workspace.';

export const defaultEmail = 'hello@example.com';

export const defaultColumns: LinkColumn[] = [
  {
    title: 'Features',
    links: [
      { label: 'Lead Tracking', href: '/#features' },
      { label: 'Email Campaigns', href: '/#solutions' },
      { label: 'CRM Connections', href: '/#solutions' },
      { label: 'Social Media Planning', href: '/#workflows' },
    ],
  },
  {
    title: 'Navigation',
    links: [
      { label: 'Case Studies', href: '/case-study' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Follow Us',
    links: [
      { label: 'Facebook', href: 'https://www.facebook.com' },
      { label: 'Instagram', href: 'https://www.instagram.com' },
      { label: 'Threads', href: 'https://www.threads.net' },
      { label: 'Pinterest', href: 'https://www.pinterest.com' },
    ],
  },
];

export const defaultCopyright = 'Copyright © 2026 Botly, Inc. Every right is reserved.';

export const defaultLegal: Link[] = [
  { label: 'Terms & Condition', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
];
