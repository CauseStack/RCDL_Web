/**
 * Reveal classes for this section's scroll motion. Each string is complete
 * and literal, so Tailwind sees every class. Put one on an element together
 * with a `data-enter` attribute (and `data-stagger="<group>"` to stagger it
 * with its siblings): SectionMotion.tsx then flips `data-enter` from
 * `hidden` to `shown` when the element enters the viewport. Without
 * JavaScript, or with reduced motion, the attribute stays empty and the
 * element shows in its final place.
 *
 * rise: fades in from 2rem lower; zoom: fades in from 94% size; fade: fades in.
 * Timing: opacity 0.8s, translate and scale 0.9s, cubic-bezier(0.22, 1, 0.36, 1),
 * delayed 90ms per step of a stagger group.
 */
export const reveal = {
  rise: 'data-[enter=hidden]:translate-y-8 data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.8s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms),translate_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms)]',
  zoom: 'data-[enter=hidden]:scale-94 data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.8s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms),scale_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms)]',
  fade: 'data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.8s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*90ms)]',
} as const;
