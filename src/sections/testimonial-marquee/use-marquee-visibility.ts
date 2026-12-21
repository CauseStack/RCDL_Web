import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './use-section-motion';

/**
 * Drives `data-marquee` on the section root (the `[data-section]` that
 * contains `ref`), read by the rows' `group-data-[marquee=…]/marquee:` classes:
 * - "off" when motion should be skipped (reduced motion, or an automated
 *   browser such as a screenshot tool): the rows stop at their start position;
 * - otherwise "paused" while the section is outside the viewport and
 *   "running" while it is in view, so the CSS animation spends no frames off screen.
 */
export function useMarqueeVisibility(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root) return;
    if (prefersReducedMotion()) {
      root.dataset.marquee = 'off';
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.dataset.marquee = entry?.isIntersecting ? 'running' : 'paused';
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [ref]);
}
