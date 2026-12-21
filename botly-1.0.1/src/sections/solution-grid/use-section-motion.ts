import { useEffect, type RefObject } from 'react';

/**
 * True when the page should skip animation and show everything in its final
 * place: the visitor asked to reduce motion, or an automated browser
 * (screenshot and preview tools) is loading the page.
 */
export function prefersReducedMotion(): boolean {
  return navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** How far (as a share of the viewport) an element must be inside before it reveals. */
const REVEAL_MARGIN = '0px 0px -12% 0px';

/**
 * How far an element has travelled through the viewport, from 0 (its top just
 * reached the bottom of the screen) to 1 (its bottom just left the top).
 */
function viewportProgress(element: Element): number {
  const rect = element.getBoundingClientRect();
  const viewport = window.innerHeight;
  return Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height)));
}

/** Numbers the members of each `data-stagger` group (--reveal-index), so they reveal one after another. */
function markStagger(elements: HTMLElement[]): void {
  const counts = new Map<string, number>();
  for (const element of elements) {
    const group = element.dataset.stagger;
    if (!group) continue;
    const index = counts.get(group) ?? 0;
    element.style.setProperty('--reveal-index', String(index));
    counts.set(group, index + 1);
  }
}

/**
 * Scroll motion for the section that contains `ref` (its `[data-section]` root):
 * - sets `data-enter="hidden"` on every reveal target, then `data-motion="on"`
 *   on the root, which switches on the transitions written as
 *   `in-data-[motion=on]:` classes in the markup;
 * - every `[data-enter]` element goes from `data-enter="hidden"` to `"shown"`
 *   the first time it is 12% inside the viewport (or already above it);
 *   members of a `data-stagger` group get `--reveal-index` for their delay;
 * - when the section has `[data-parallax]` layers, `--scroll-progress` on the
 *   root (0 entering, 1 leaving) drives their drift.
 * Does nothing when motion is reduced, so the server HTML stays as it is.
 */
export function useSectionMotion(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root || prefersReducedMotion()) return;

    // Hide the reveal targets first, while transitions are still off, and let the
    // browser apply it; only then switch motion on. Targets already in view then
    // reveal on the observer's next callback, so even the entrance on load plays.
    const revealed = [...root.querySelectorAll<HTMLElement>('[data-enter]')];
    markStagger(revealed);
    for (const element of revealed) element.dataset.enter = 'hidden';
    void root.offsetHeight;
    root.dataset.motion = 'on';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          (entry.target as HTMLElement).dataset.enter = 'shown';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: REVEAL_MARGIN },
    );
    for (const element of revealed) observer.observe(element);

    let frame = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty('--scroll-progress', viewportProgress(root).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const parallax = root.querySelector('[data-parallax]') !== null;
    if (parallax) {
      update();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);
}
