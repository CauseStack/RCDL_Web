/**
 * Sample copy for the dashboard call to action. These defaults are the final
 * Botly copy: SiteLayout renders <CtaDashboard /> without props on every page.
 */
export interface Action {
  label: string;
  href: string;
}

export const defaultCta = {
  title: 'Join Botly Today',
  text: 'Bring email, social posts, lead scoring and your CRM into one platform that keeps working while you sleep and reports results.',
  action: { label: 'Start Free Trial', href: '/#contact' } satisfies Action,
};
