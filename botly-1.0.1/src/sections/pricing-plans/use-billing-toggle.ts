import { useEffect, type RefObject } from 'react';

export type Billing = 'monthly' | 'yearly';

/**
 * Billing switch for the section that contains `ref` (its `[data-section]` root).
 * The switch (`[data-billing-switch]`, role="switch") is "on" for monthly
 * prices, as on the original design. Clicking it (or Space/Enter, native to a
 * button) flips `data-billing` on the root between "monthly" and "yearly";
 * the markup shows the matching prices with `group-data-[billing=…]/plans:`
 * classes.
 */
export function useBillingToggle(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const button = root?.querySelector<HTMLButtonElement>('[data-billing-switch]');
    if (!root || !button) return;

    const set = (billing: Billing) => {
      root.dataset.billing = billing;
      button.setAttribute('aria-checked', String(billing === 'monthly'));
    };
    const onClick = () => set(root.dataset.billing === 'yearly' ? 'monthly' : 'yearly');

    button.disabled = false;
    button.addEventListener('click', onClick);
    return () => button.removeEventListener('click', onClick);
  }, [ref]);
}
