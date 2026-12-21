import { useRef } from 'react';
import { useAccordion } from './use-accordion';

/**
 * Makes the FAQ rows an accordion (see use-accordion.ts). It renders only a
 * hidden marker: the questions and answers stay server-rendered Astro markup.
 */
export default function Accordion() {
  const ref = useRef<HTMLSpanElement>(null);
  useAccordion(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
