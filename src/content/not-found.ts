// 404 page copy.
import type { ComponentProps } from 'astro/types';
import type NotFound from '../sections/not-found/NotFound.astro';

// 404 page.

export const notFound = {
  headingLevel: 'h1',
  label: 'Error 404',
  title: 'Oops! Page Gone',
  text: 'The page you tried to open has moved or never existed at all. Head back home and let Botly point you in the right direction.',
  cta: { label: 'Back To Homepage', href: '/' },
} satisfies ComponentProps<typeof NotFound>;
