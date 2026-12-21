/** Sample copy and item types for the testimonial marquee. Names, roles and brands are fictional. */

/** Built-in original brand glyphs (Brand.astro draws them). */
export type BrandGlyph = 'tiles' | 'dots' | 'word' | 'arrow' | 'burst' | 'chevron' | 'ring' | 'leaf';

export interface Brand {
  name: string;
  glyph: BrandGlyph;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  brand: Brand;
  /** Avatar photo URL (square, shown at 64px). Without it a neutral round slot shows. */
  photo?: string;
  /** Alt text for the photo. */
  photoAlt?: string;
}

export const defaultEyebrow = 'Customer Love';

export const defaultTitle = ['Hear What Our Clients', 'Have to Say About Us'];

export const defaultTestimonials: Testimonial[] = [
  {
    name: 'Ethan Brooks',
    role: 'Full-Stack Developer',
    quote: 'Joined the Botly early access and my first thought was that THIS is the friendly automation tool our team lacked',
    brand: { name: 'tandem', glyph: 'tiles' },
  },
  {
    name: 'Liam Carter',
    role: 'Growth Marketer',
    quote: 'Set up our first nurture flow in an afternoon. The builder feels calm and clear, and the reports finally make sense',
    brand: { name: 'orbit', glyph: 'dots' },
  },
  {
    name: 'Noah Bennett',
    role: 'Head of Operations',
    quote: 'We swapped four separate tools for Botly last spring and our weekly campaign prep dropped from days to a few hours',
    brand: { name: 'pebble', glyph: 'word' },
  },
  {
    name: 'Mason Reed',
    role: 'Sales Director',
    quote: 'The lead scoring alone paid for the plan. Sales now gets warm contacts every morning without anyone lifting a finger',
    brand: { name: 'kestrel', glyph: 'arrow' },
  },
  {
    name: 'Lucas Hayes',
    role: 'Startup Founder',
    quote: 'Clean interface, fair pricing and a support team that replies in minutes. Just what a small team like ours needs',
    brand: { name: 'lumo', glyph: 'burst' },
  },
  {
    name: 'Owen Fletcher',
    role: 'Email Specialist',
    quote: 'Our email open rates climbed after the first month. Botly picks the send time for each contact and it just works',
    brand: { name: 'vantly', glyph: 'chevron' },
  },
  {
    name: 'Caleb Morris',
    role: 'Product Manager',
    quote: 'I expected another bloated CRM add-on, but Botly is fast, focused and a genuine pleasure to use every single day',
    brand: { name: 'nova', glyph: 'ring' },
  },
  {
    name: 'Ryan Walsh',
    role: 'E-commerce Lead',
    quote: 'Connecting our store, inbox and ads took ten minutes. Now every channel feeds the same tidy pipeline in real time',
    brand: { name: 'fernly', glyph: 'leaf' },
  },
];
