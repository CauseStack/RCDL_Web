/**
 * Sample data and labels for the dashboard mockup (Dashboard.astro). Pass your
 * own object as the `dashboard` prop to change what the mockup shows.
 */
import type { Glyph } from './glyphs';

export interface Bar {
  label: string;
  /** Bar height in mockup pixels (the tallest bar is 145). */
  value: number;
}

export interface Stat {
  label: string;
  value: string;
  note: string;
}

export interface Channel {
  app: Glyph;
  name: string;
  dates: string;
  amount: string;
}

export interface Task {
  app: Glyph;
  name: string;
}

export interface DashboardData {
  spend: { title: string; text: string; bars: Bar[]; highlight: number };
  trend: { title: string; text: string; months: string[] };
  overview: string;
  stats: Stat[];
  users: { title: string; link: string; label: string; value: string; /** 0–1 share of the gauge. */ share: number };
  channels: { title: string; link: string; items: Channel[] };
  campaigns: { title: string; columns: { label: string; task: Task }[] };
}

export const defaultDashboard: DashboardData = {
  spend: {
    title: 'Ad Spend Overview',
    text: 'Monthly spend across each channel',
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
  trend: {
    title: 'Revenue Growth',
    text: 'Six months of campaign earnings',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  },
  overview: 'Campaign Summary',
  stats: [
    { label: 'Total Spend', value: '$87,098.98', note: 'Versus the last month' },
    { label: 'Avg. Monthly Budget', value: '$54,010.27', note: 'Versus the last month' },
    { label: 'Leads Captured', value: '78,099', note: 'Versus the last month' },
  ],
  users: { title: 'Engaged Users', link: 'View all', label: 'Engaged now', value: '40%', share: 0.4 },
  channels: {
    title: 'Channel Revenue',
    link: 'View all',
    items: [
      { app: 'lumo', name: 'Lumo', dates: '8 Jan - 2 Feb', amount: '$878.82' },
      { app: 'pebble', name: 'Pebble', dates: '28 Jan - 31 Jan', amount: '$563.98' },
      { app: 'orbit', name: 'Orbit', dates: '15 Jan - 24 Jan', amount: '$123.09' },
    ],
  },
  campaigns: {
    title: 'Latest Campaigns',
    columns: [
      { label: 'To Do', task: { app: 'kestrel', name: 'Kestrel' } },
      { label: 'Running', task: { app: 'tandem', name: 'Tandem' } },
      { label: 'Complete', task: { app: 'northwind', name: 'Northwind' } },
    ],
  },
};
