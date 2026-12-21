import { useRef } from 'react';
import { useSectionMotion } from './use-section-motion';

/**
 * Runs the section's scroll motion (see use-section-motion.ts). It renders
 * only a hidden marker: the content stays server-rendered Astro markup, and
 * the hook finds the section root from the marker.
 */
export default function SectionMotion() {
  const ref = useRef<HTMLSpanElement>(null);
  useSectionMotion(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
