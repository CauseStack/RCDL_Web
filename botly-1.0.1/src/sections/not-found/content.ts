/** Sample content for the 404 section. Pass your own copy from the page. */

export interface Link {
  label: string;
  href: string;
}

export const defaultLabel = 'Error 404';

export const defaultTitle = 'Oops! Page Gone';

export const defaultText =
  'The page you tried to open has moved or never existed at all. Head back home and let Botly point you in the right direction.';

export const defaultCta: Link = { label: 'Back To Homepage', href: '/' };
