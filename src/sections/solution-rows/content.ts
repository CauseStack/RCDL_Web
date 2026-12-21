/**
 * Sample copy, mockup data and item types for the solution rows. Pass your own
 * copy as props from the page; these defaults only make the section render on
 * its own.
 */
export type RowMockup = 'posts' | 'revenue' | 'clients' | 'task';

export interface Row {
  title: string;
  text: string;
  /** Three short check points. */
  points: string[];
  /** Which mockup the row shows. */
  mockup: RowMockup;
}

export type ChannelIcon = 'mail' | 'push' | 'sms';

export interface ChannelShare {
  icon: ChannelIcon;
  label: string;
  /** Share of the bar, 0–100. */
  value: number;
}

export interface Client {
  name: string;
  seen: string;
  status: string;
}

/** Labels and numbers inside the four mockups. */
export interface RowMockups {
  posts: { back: string; backDate: string; title: string[]; tag: string; schedule: string; date: string; tagged: string };
  email: { label: string; total: string; channels: ChannelShare[] };
  clients: { search: string; add: string; rows: Client[] };
  task: { chips: string[]; date: string; title: string; text: string[] };
}

export const defaultRows = {
  badge: 'How It Works',
  title: ['Scale Every Campaign', 'With Less Effort'],
  rows: [
    {
      title: 'Social Publishing Planner',
      text: 'Keep your audience engaged and guide every lead smoothly through the funnel with timely, relevant posts.',
      points: ['Build automated email sequences', 'Tailor every message to its reader', 'Clear reports show which posts work'],
      mockup: 'posts',
    },
    {
      title: 'Lead Scoring Workflows',
      text: 'Botly gives every lead a numeric score based on how they engage with you, such as opening emails or clicking links.',
      points: [
        'See which of your marketing channels bring in the largest share of your new leads.',
        'Focus your time on the leads that are most likely to turn into paying customers.',
        'Trigger follow-up emails automatically',
      ],
      mockup: 'revenue',
    },
    {
      title: 'Smarter Campaign Tuning',
      text: 'Any update made in one tool shows up in the other within seconds, so every single team works from the same data.',
      points: [
        'Live two-way sync keeps every customer record consistent and accurate.',
        'Segment your email lists using the CRM details you already hold on each and every contact.',
        'When a lead clicks a link in your email, Botly can open a follow-up task in your CRM.',
      ],
      mockup: 'clients',
    },
    {
      title: 'Hands-Free Task Creation',
      text: 'Plan and publish posts across all of your social media channels at the very moments your audience is most active.',
      points: ['Publish to every one of your social channels at once', 'Listening tools follow the conversations that matter', 'Measure how well each social campaign performs.'],
      mockup: 'task',
    },
  ] satisfies Row[],
};

export const defaultMockups: RowMockups = {
  posts: {
    back: 'Growth webinar recap for',
    backDate: '2024',
    title: ['Launch post for', 'a fintech brand'],
    tag: '#LaunchWeek',
    schedule: 'Goes live on',
    date: '12 Jun, 2024',
    tagged: 'Tagged by Omar, Daniel and Kenji…',
  },
  email: {
    label: 'Channel Revenue',
    total: '$5,782.21',
    channels: [
      { icon: 'mail', label: 'Email', value: 82 },
      { icon: 'push', label: 'Push', value: 28 },
      { icon: 'sms', label: 'Text', value: 49 },
    ],
  },
  clients: {
    search: 'Search',
    add: 'New Client',
    rows: [
      { name: 'Omar Lindqvist', seen: 'Seen 2 hrs ago', status: 'Ongoing' },
      { name: 'Daniel Brooks', seen: 'Seen 23 hrs ago', status: 'Closed' },
      { name: 'Kenji Arata', seen: 'Seen 2 hrs ago', status: 'Ongoing' },
    ],
  },
  task: {
    chips: ['Social', 'Design'],
    date: '24 Jan',
    title: 'Launch post for a fintech brand',
    text: ['This draft shows the layout, copy and', 'visuals planned for the launch week'],
  },
};
