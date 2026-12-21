// Copy shared by several pages: logo strip, FAQ, the "Join Botly" call to action and the integration pills.
import type { ComponentProps } from 'astro/types';
import { people, unsplash } from '../data/photos';
import type CtaDashboard from '../sections/cta-dashboard/CtaDashboard.astro';
import type FaqAccordion from '../sections/faq-accordion/FaqAccordion.astro';
import type IntegrationPills from '../sections/integration-pills/IntegrationPills.astro';
import type LogoStrip from '../sections/logo-strip/LogoStrip.astro';

// Logo strip copy shared by the home, company and contact pages.

export const logos = {
  caption: 'Teams behind some of the fastest-growing open-source projects already run on Botly.',
  logos: [
    { mark: 'drop', name: 'lumo' },
    { mark: 'swirl', name: 'orbit' },
    { mark: 'node', name: 'Tandem' },
    { mark: 'stack', name: 'northbeam' },
    { mark: 'dots', name: 'Tidewell' },
  ],
} satisfies ComponentProps<typeof LogoStrip>;

// FAQ copy shared by the feature, feature-details, pricing and contact pages.

export const faq = {
  badge: 'Common Questions',
  title: ['Here for You When', 'You Need a Hand'],
  items: [
    {
      question: 'How do you work with new clients, step by step?',
      answer:
        'Botly takes the busywork out of marketing by running routine tasks for you, warming up new leads and sending each contact content that fits them. Your team moves faster, reaches the right people at the right moment and sees stronger results and a better return on every campaign.',
    },
    {
      question: 'How does marketing automation save my team time and money?',
      answer:
        'Shape this answer around the concrete gains automation brings to your own audience, your industry and the way your whole team works today.',
    },
    {
      question: 'What does marketing automation do, and how is it run?',
      answer:
        'It watches what your contacts do, such as opening an email, visiting a page or filling in a form, and answers with the next step you set up in advance. Each workflow is a simple chain of triggers and actions, so the right message goes out on time without anyone pressing send.',
    },
    {
      question: 'How can I track the return I get from a marketing automation strategy?',
      answer:
        'Compare the revenue your automated campaigns bring in with what you spend on the tool and the hours it saves. Botly ties every deal back to the emails, posts and pages that touched it, so you can see which workflows pay for themselves and which ones need another look.',
    },
    {
      question: 'Can marketing automation be tailored to fit the unique needs of my business?',
      answer:
        'Yes. You decide which events start a workflow, who it reaches and what each message says. Custom fields, segments and branching paths let you mirror your own sales process, and templates give you a head start that you can rework to suit your brand, your offer and your customers.',
    },
    {
      question: 'Which kinds of daily tasks can be handed over to marketing automation software?',
      answer:
        'Welcome series, lead scoring, follow-up reminders, social posting, list cleanup and CRM updates are the usual first picks. Anything you repeat on a schedule or after a clear trigger is a good fit, which frees your team for strategy, creative work and the conversations that close deals.',
    },
  ],
} satisfies ComponentProps<typeof FaqAccordion>;

/** Avatars on the dashboard mockup's campaign board (three per card). */
const boardAvatars = [people.curly, people.glasses, people.beard, people.tee, people.denim, people.bald, people.navy, people.chin, people.suit].map(
  (photo) => unsplash(photo.id, 96, 96),
);

/** Every page: "Join Botly" call to action. */
export const cta = {
  title: 'Join Botly Today',
  text: 'Bring email, social posts, lead scoring and your CRM into one platform that keeps working while you sleep and reports results.',
  action: { label: 'Start Free Trial', href: '/#contact' },
  avatars: boardAvatars,
} satisfies ComponentProps<typeof CtaDashboard>;

// Feature details and case-study detail pages: integration pills copy (IntegrationPills section).

export const integrations = {
  title: 'Connections with the tools you love',
  apps: [
    { glyph: 'leaf', name: 'Leafline' },
    { glyph: 'check', name: 'Tickwise' },
    { glyph: 'cloud', name: 'Nimbolt' },
    { glyph: 'note', name: 'Inkwell Notes' },
    { glyph: 'bevel', name: 'Bevelry' },
    { glyph: 'chat', name: 'Murmurly' },
    { glyph: 'star', name: 'Starvo' },
    { glyph: 'swirl', name: 'Swirlo' },
    { glyph: 'fox', name: 'Foxlet' },
    { glyph: 'arc', name: 'Anvila' },
  ],
} satisfies ComponentProps<typeof IntegrationPills>;
