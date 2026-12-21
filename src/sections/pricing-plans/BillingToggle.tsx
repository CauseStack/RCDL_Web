import { useRef } from 'react';
import { useBillingToggle } from './use-billing-toggle';

/**
 * Makes the Monthly/Yearly switch work (see use-billing-toggle.ts). It renders
 * only a hidden marker: the switch and both price sets stay server-rendered
 * Astro markup, so the monthly prices show without JavaScript.
 */
export default function BillingToggle() {
  const ref = useRef<HTMLSpanElement>(null);
  useBillingToggle(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
