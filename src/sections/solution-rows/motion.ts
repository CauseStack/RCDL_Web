/**
 * Reveal classes for this section, used with SectionMotion.tsx (`data-enter`).
 * As on the source: `rise` fades in and rises 50px, `fade` only fades in;
 * members of a `data-stagger` group follow one another 120ms apart.
 * Each string is complete and literal, so Tailwind sees every class.
 */
export const enter = {
  rise: 'data-[enter=hidden]:translate-y-[50px] data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.8s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*120ms),translate_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*120ms)]',
  fade: 'data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(var(--reveal-index,0)*120ms)]',
} as const;
