/**
 * Sample copy and item types for the dashboard hero. Pass your own copy as
 * props from the page; these defaults only make the section render on its own.
 */
export interface Action {
  label: string;
  href: string;
}

export const defaultHero = {
  badge: 'Introducing Botly',
  /** One item per line on desktop. */
  title: ['Streamline Your Marketing Pipeline', 'and Multiply Sales Outcomes'],
  text: 'Plan, launch and measure each campaign from one calm workspace, with smart triggers, lead scoring and reports that update on their own.',
  primary: { label: 'Start Your 14-Day Trial', href: '/#contact' } satisfies Action,
  secondary: { label: 'Schedule a Demo', href: '/#contact' } satisfies Action,
};
