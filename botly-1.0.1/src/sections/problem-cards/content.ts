/**
 * Sample copy, mockup data and item types for the problem cards. Pass your own
 * copy as props from the page; these defaults only make the section render on
 * its own.
 */
import type { Glyph } from './glyphs';

export type FeatureIconName = 'insight' | 'rocket' | 'megaphone';

export interface Feature {
  icon: FeatureIconName;
  title: string;
  text: string;
}

export interface Bar {
  label: string;
  /** Bar height in mockup pixels (the tallest bar is 145). */
  value: number;
}

export interface SocialStat {
  app: Glyph;
  name: string;
  value: string;
}

export interface BoardTask {
  app: Glyph;
  appName: string;
  title: string;
  date: string;
}

/** Labels and numbers inside the three mockup cards. */
export interface ProblemMockups {
  insights: { title: string; text: string; months: string[]; socials: SocialStat[] };
  revenue: {
    /** The faded channel row peeking in above the chart. */
    channel: { app: Glyph; name: string; dates: string; amount: string };
    title: string;
    text: string;
    bars: Bar[];
    highlight: number;
  };
  board: { columns: { label: string; task: BoardTask }[]; /** Index of the tinted (active) column. */ active: number };
}

export const defaultProblem = {
  badge: 'The Challenge',
  title: ['One Smart Platform for', 'Hands-Free Marketing'],
  features: [
    {
      icon: 'insight',
      title: 'Clear Data Insights',
      text: 'Botly gathers useful signals from every channel your team runs, from website visits and form fills to email opens, replies and clicks.',
    },
    {
      icon: 'rocket',
      title: 'Grow Revenue',
      text: 'Higher revenue comes from smarter targeting, faster follow-ups and steady improvements made across every single stage of the funnel.',
    },
    {
      icon: 'megaphone',
      title: 'Hands-Off Campaigns',
      text: 'The main aim of automating your marketing is to save precious time, lift the quality of each touchpoint and win far better results overall.',
    },
  ] satisfies Feature[],
};

export const defaultMockups: ProblemMockups = {
  insights: {
    title: 'Visitor Trends',
    text: 'Weekly visits across channels',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    socials: [
      { app: 'lumo', name: 'Lumo', value: '82.3k users' },
      { app: 'orbit', name: 'Orbit', value: '82.3k users' },
    ],
  },
  revenue: {
    channel: { app: 'orbit', name: 'Orbit', dates: '15 Jan - 24 Jan', amount: '$123.09' },
    title: 'Campaign Revenue',
    text: 'Monthly earnings from all your campaigns',
    bars: [
      { label: 'Jan', value: 107 },
      { label: 'Feb', value: 67 },
      { label: 'Mar', value: 107 },
      { label: 'Apr', value: 145 },
      { label: 'May', value: 67 },
      { label: 'Jun', value: 107 },
    ],
    highlight: 3,
  },
  board: {
    columns: [
      { label: 'To Do', task: { app: 'prism', appName: 'Prism', title: 'Spring product launch', date: '24 Jan' } },
      { label: 'Running', task: { app: 'quill', appName: 'Quill', title: 'Partner webinar series', date: '12 Jan' } },
      { label: 'Complete', task: { app: 'kestrel', appName: 'Kestrel', title: 'Holiday email campaign', date: '15 Jan' } },
    ],
    active: 1,
  },
};
