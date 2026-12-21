/** Sample copy and item types for the plan comparison table. */

export interface CompareRow {
  label: string;
  /** One value per plan, in the order of `plans`: true draws a check, false a cross. */
  values: boolean[];
}

export interface CompareGroup {
  name: string;
  rows: CompareRow[];
}

export const defaultEyebrow = 'Plan Details';

export const defaultTitle = ['Compare How Plans Differ'];

export const defaultPlans = ['Starter', 'Growth', 'Scale'];

/** Screen-reader words for the check and cross marks. */
export const defaultMarkLabels = { included: 'Included', excluded: 'Not included' };

export const defaultGroups: CompareGroup[] = [
  {
    name: 'Lead Discovery',
    rows: [
      { label: 'Top-tier real-time data sync', values: [false, false, true] },
      { label: 'Simple, safe file sharing', values: [true, true, true] },
      { label: 'No cap on signature requests', values: [true, true, true] },
    ],
  },
  {
    name: 'CRM Sync Tools',
    rows: [
      { label: 'Live document view analytics', values: [true, false, true] },
      { label: 'Two-step passcode verification', values: [false, true, true] },
      { label: 'Smart data labelling', values: [false, true, true] },
    ],
  },
  {
    name: 'Social Media Scheduling',
    rows: [
      { label: 'Community Forum', values: [true, true, true] },
      { label: 'Email Help Desk', values: [true, true, true] },
      { label: 'Flexible Licensing', values: [true, true, true] },
    ],
  },
  {
    name: 'Email Campaigns',
    rows: [
      { label: 'Email and phone finder', values: [true, false, true] },
      { label: 'In-depth reporting', values: [true, true, true] },
      { label: 'Live team collaboration', values: [false, false, true] },
    ],
  },
];
