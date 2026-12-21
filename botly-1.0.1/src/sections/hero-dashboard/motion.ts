/**
 * Entrance classes for this hero, used with SectionMotion.tsx (`data-enter`).
 * Like the source, each item fades in and rises 50px; the items follow one
 * another 150ms apart (--reveal-index from `data-stagger`) after a 150ms wait.
 * Each string is complete and literal, so Tailwind sees every class.
 */
export const enter = {
  rise: 'data-[enter=hidden]:translate-y-[50px] data-[enter=hidden]:opacity-0 in-data-[motion=on]:[transition:opacity_0.8s_cubic-bezier(0.22,1,0.36,1)_calc(150ms+var(--reveal-index,0)*150ms),translate_0.9s_cubic-bezier(0.22,1,0.36,1)_calc(150ms+var(--reveal-index,0)*150ms)]',
} as const;

/**
 * The dashboard starts 50px low (no fade) and lifts into place once half of it
 * is in view (DashboardLift.tsx sets data-lift from "down" to "up").
 */
export const lift =
  'data-[lift=down]:translate-y-[50px] data-[lift=up]:[transition:translate_1s_cubic-bezier(0.22,1,0.36,1)]';
