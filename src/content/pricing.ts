// Pricing page copy.
import type { ComponentProps } from 'astro/types';
import type CompareTable from '../sections/compare-table/CompareTable.astro';
import type PricingPlans from '../sections/pricing-plans/PricingPlans.astro';

/** Pricing page: the plans as the page title (h1). */
export const pricingPage = {
  id: 'plans',
  headingLevel: 'h1',
  eyebrow: 'Our Pricing',
  title: ['Select the Plan That Fits'],
} satisfies ComponentProps<typeof PricingPlans>;

/** Pricing page: plan comparison table. */
export const compare = {
  id: 'compare',
  eyebrow: 'Plan Details',
  title: ['Compare How Plans Differ'],
  plans: ['Starter', 'Growth', 'Scale'],
} satisfies ComponentProps<typeof CompareTable>;
