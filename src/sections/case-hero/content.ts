/** A button link in the hero. */
export interface HeroLink {
  label: string;
  href: string;
}

/** Sample buttons used when none are passed. */
export const samplePrimary: HeroLink = { label: 'Start a free trial', href: '#' };
export const sampleSecondary: HeroLink = { label: 'See pricing', href: '#' };
