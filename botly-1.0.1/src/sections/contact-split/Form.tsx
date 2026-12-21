import { useRef } from 'react';
import { useForm } from './use-form';

/**
 * Runs the contact form (see use-form.ts). It renders only a hidden marker:
 * the form stays server-rendered Astro markup.
 */
export default function Form() {
  const ref = useRef<HTMLSpanElement>(null);
  useForm(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
