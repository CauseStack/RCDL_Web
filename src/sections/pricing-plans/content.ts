/** Sample copy and item types for the pricing plans section. */

/** One billing period of a plan: the price shown and an optional discount pill. */
export interface PlanPrice {
  /** Price as shown, currency included ("$199"). */
  amount: string;
  /** Orange pill next to the price ("10% OFF"); omit to hide it. */
  discount?: string;
}

export interface Plan {
  name: string;
  text: string;
  monthly: PlanPrice;
  yearly: PlanPrice;
  /** Link button under the price. */
  cta: { label: string; href: string };
  /** Five or so lines under "Included features". */
  features: string[];
  /** Draws the card on the lavender gradient instead of grey. */
  featured?: boolean;
}

/** Labels of the Monthly/Yearly switch and its pill. */
export interface BillingLabels {
  monthly: string;
  yearly: string;
  /** Orange pill after "Yearly"; empty hides it. */
  badge: string;
  /** Unit line under each price, before the period ("/per user"). */
  unit: string;
  /** Period after the unit for each billing mode. */
  monthlyPeriod: string;
  yearlyPeriod: string;
}

export const defaultEyebrow = 'Our Pricing';

export const defaultTitle = ['Pick the Best Plan for', 'Your Whole Company'];

export const defaultFeaturesLabel = 'Included features';

export const defaultBilling: BillingLabels = {
  monthly: 'Monthly',
  yearly: 'Yearly',
  badge: 'SAVE UP TO 20%',
  unit: '/per user',
  monthlyPeriod: '/month',
  yearlyPeriod: '/year',
};

const features = [
  'Smart contact enrichment',
  'Unlimited workflow building',
  'Room for 1000 contacts',
  'Priority helpdesk',
  'Better email delivery',
];

const cta = { label: 'Start Your 14-Day Trial', href: '/#contact' };

export const defaultPlans: Plan[] = [
  {
    name: 'Starter',
    text: 'Bring the core automation tools together in one place. Grow your audience with smart flows.',
    monthly: { amount: '$199', discount: '10% OFF' },
    yearly: { amount: '$250' },
    cta,
    features,
  },
  {
    name: 'Growth',
    text: 'Get richer automation for busy teams in one place. Grow your pipeline with smart flows.',
    monthly: { amount: '$275', discount: '15% OFF' },
    yearly: { amount: '$375' },
    cta,
    features,
    featured: true,
  },
  {
    name: 'Scale',
    text: 'Run advanced automation on every channel at once. Grow your revenue with smart flows.',
    monthly: { amount: '$389', discount: '20% OFF' },
    yearly: { amount: '$489' },
    cta,
    features,
  },
];
