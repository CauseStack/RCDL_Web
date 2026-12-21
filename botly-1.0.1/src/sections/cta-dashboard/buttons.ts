/** Colour classes for PillButton.astro, one complete literal string per tone. */
export type PillTone = 'dark' | 'light';

export const pillTones: Record<PillTone, string> = {
  /** Dark gradient pill with white text; lightens on hover. */
  dark: 'bg-[linear-gradient(var(--color-btn-from,#4c5064),var(--color-btn-to,#07080e))] text-white hover:brightness-125',
  /** White pill with ink text; turns grey on hover. */
  light: 'bg-white text-(--color-ink,#090c1c) hover:bg-(--color-surface,#f4f5f8)',
};
