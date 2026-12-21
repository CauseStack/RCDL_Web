// Sample copy and item types for the contact split. Pages pass their own copy as props.

/** One form field. `half` fields share a row on desktop. */
export interface ContactField {
  /** Field name (also the id suffix). */
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea';
  placeholder?: string;
  required?: boolean;
  /** Autocomplete hint, e.g. "given-name". */
  autocomplete?: string;
  half?: boolean;
}

/** The pastel card on the left. */
export interface ContactCard {
  /** Card heading, one item per line. */
  title: string[];
  /** Bold lead line above the list. */
  lead: string;
  /** Check-mark list items. */
  points: string[];
  /** Label above the email address. */
  emailLabel: string;
  email: string;
}

export const sampleCard: ContactCard = {
  title: ['Our goal is to back every', 'growing business.'],
  lead: 'See how Botly can lighten your workload',
  points: [
    'Check which plans include CRM sync and which extra features come bundled with each one.',
    'Each plan sets its own cap on how many contacts or leads you are able to keep on file.',
    'Learn what you can automate with workflows, from welcome series to lead nurture paths',
    'Ask how our team can help you plan, build and launch your very first automated flows',
  ],
  emailLabel: 'Email Us Here',
  email: 'hello@example.com',
};

export const sampleFields: ContactField[] = [
  { name: 'first-name', label: 'Given Name', type: 'text', placeholder: 'Enter first name', required: true, autocomplete: 'given-name', half: true },
  { name: 'last-name', label: 'Family Name', type: 'text', placeholder: 'Enter last name', required: true, autocomplete: 'family-name', half: true },
  { name: 'email', label: 'Work Email', type: 'email', placeholder: 'name@company.com', required: true, autocomplete: 'email' },
  { name: 'subject', label: 'Topic', type: 'text', required: true },
  { name: 'message', label: 'Your Message', type: 'textarea' },
];
