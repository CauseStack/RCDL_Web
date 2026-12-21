import { useRef } from 'react';
import { useMarqueeVisibility } from './use-marquee-visibility';

/**
 * Pauses the testimonial rows while the section is off screen (see
 * use-marquee-visibility.ts). It renders only a hidden marker: the rows stay
 * server-rendered Astro markup and run on CSS keyframes, also without
 * JavaScript.
 */
export default function MarqueeMotion() {
  const ref = useRef<HTMLSpanElement>(null);
  useMarqueeVisibility(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
