/**
 * Sample copy, mockup data and item types for the solution grid. Pass your own
 * copy as props from the page; these defaults only make the section render on
 * its own.
 */
import type { Glyph } from './glyphs';

export interface CardCopy {
  title: string;
  text: string;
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

export interface AppToggle {
  app: Glyph;
  name: string;
  text: string;
  on: boolean;
}

/** Labels and numbers inside the four mockups. */
export interface GridMockups {
  email: { label: string; total: string; channels: ChannelShare[] };
  lead: { title: string[]; tag: string; time: string; note: string };
  crm: { clients: string; search: string; add: string; months: string[]; rows: Client[] };
  apps: { title: string; items: AppToggle[] };
}

export const defaultGrid = {
  badge: 'Our Solution',
  title: ['Grow Your Marketing', 'Without Extra Effort'],
  /** Card copy in order: email, lead, CRM, social. */
  cards: [
    { title: 'Email Campaigns', text: 'Send tailored emails to each lead and customer, fully on autopilot.' },
    { title: 'Lead Tracking', text: 'Botly helps your team capture, score and nurture new leads with far less manual effort.' },
    { title: 'CRM Connection', text: 'Link the CRM you already use and keep customer data in sync.' },
    { title: 'Social Media Scheduling', text: 'Plan, schedule and publish posts to every one of your social channels from a single shared calendar.' },
  ] satisfies CardCopy[],
};

export const defaultMockups: GridMockups = {
  email: {
    label: 'Channel Revenue',
    total: '$5,782.21',
    channels: [
      { icon: 'mail', label: 'Email', value: 82 },
      { icon: 'push', label: 'Push', value: 28 },
      { icon: 'sms', label: 'Text', value: 49 },
    ],
  },
  lead: { title: ['Launch post for', 'a fintech brand'], tag: '#LaunchWeek', time: '20 min job', note: '20+ Entries Submitted' },
  crm: {
    clients: '80+ Clients Joined',
    search: 'Search',
    add: 'New Client',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    rows: [
      { name: 'Omar Lindqvist', seen: 'Seen 2 hrs ago', status: 'Ongoing' },
      { name: 'Daniel Brooks', seen: 'Seen 23 hrs ago', status: 'Closed' },
      { name: 'Kenji Arata', seen: 'Seen 2 hrs ago', status: 'Ongoing' },
    ],
  },
  apps: {
    title: 'Connected Apps',
    items: [
      { app: 'lumo', name: 'Lumo', text: 'Sync with Lumo', on: true },
      { app: 'vexa', name: 'Vexa', text: 'Sync with Vexa', on: true },
      { app: 'pebble', name: 'Pebble', text: 'Sync with Pebble', on: true },
      { app: 'halo', name: 'Halo', text: 'Sync with Halo', on: false },
      { app: 'pinwheel', name: 'Pinwheel', text: 'Sync with Pinwheel', on: false },
      { app: 'tally', name: 'Tally', text: 'Sync with Tally', on: true },
      { app: 'linkly', name: 'Linkly', text: 'Sync with Linkly', on: true },
    ],
  },
};
