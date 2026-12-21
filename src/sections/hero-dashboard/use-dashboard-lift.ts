import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from './use-section-motion';

/** Share of the dashboard that must be visible before it lifts (as on the source). */
const LIFT_THRESHOLD = 0.5;

/**
 * Lifts every `[data-lift]` element in the section that contains `ref`: it is
 * set to `data-lift="down"` (50px low, no transition), and switches to `"up"`
 * the first time half of it is in view (or it is already above the viewport).
 * Does nothing when motion is reduced, so the server HTML stays in place.
 */
export function useDashboardLift(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || prefersReducedMotion()) return;
    const targets = [...root.querySelectorAll<HTMLElement>('[data-lift]')];
    for (const target of targets) target.dataset.lift = 'down';
    void root.offsetHeight;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const above = entry.boundingClientRect.bottom < 0;
          if (entry.intersectionRatio < LIFT_THRESHOLD && !above) continue;
          (entry.target as HTMLElement).dataset.lift = 'up';
          observer.unobserve(entry.target);
        }
      },
      { threshold: [0, LIFT_THRESHOLD] },
    );
    for (const target of targets) observer.observe(target);
    return () => observer.disconnect();
  }, [ref]);
}
