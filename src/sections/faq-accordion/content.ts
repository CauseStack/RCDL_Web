/** Types and sample content for the FAQ. Pass your own copy from the page. */

export interface FaqItem {
  question: string;
  answer: string;
}

export const defaultBadge = 'Common Questions';

/** One string per line, as the title wraps on desktop. */
export const defaultTitle = ['Here for You When', 'You Need a Hand'];

export const defaultItems: FaqItem[] = [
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
];
