/**
 * Smooth, eased page scrolling with Lenis (https://github.com/darkroomengineering/lenis).
 * Turned on by `smoothScroll` in src/data/site.ts (the layout sets
 * data-smooth-scroll on <html>). Skipped for visitors who reduce motion.
 * In-page links (#services, #contact…) glide to their section too.
 */
import Lenis from 'lenis';

const wanted = document.documentElement.dataset.smoothScroll === 'true';
// Automated browsers (screenshot tools) scroll instantly so their captures are exact.
const reduceMotion = navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (wanted && !reduceMotion) {
  const lenis = new Lenis({ anchors: { offset: -96 }, autoRaf: true });
  // Expose it for debugging in the browser console.
  Object.assign(window, { lenis });
}
