import { useEffect, type RefObject } from 'react';

/**
 * FAQ accordion for the section that contains `ref`: one row open at a time.
 * `data-open-index` on the section root picks the row open on load (-1 opens
 * none). Each `[data-faq-btn]` controls the panel named by its aria-controls;
 * the panel's `data-expanded` drives its height animation in the markup.
 * Without JavaScript every answer stays open.
 */
export function useAccordion(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    if (!root) return;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-faq-btn]')];
    const openIndex = Number(root.dataset.openIndex ?? 0);
    const set = (button: HTMLButtonElement, open: boolean) => {
      button.setAttribute('aria-expanded', String(open));
      const panel = root.querySelector<HTMLElement>(`#${CSS.escape(button.getAttribute('aria-controls') ?? '')}`);
      if (panel) panel.dataset.expanded = String(open);
    };
    const handlers = buttons.map((button, index) => {
      set(button, index === openIndex);
      const onClick = () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        buttons.forEach((other) => set(other, other === button ? open : false));
      };
      button.addEventListener('click', onClick);
      return () => button.removeEventListener('click', onClick);
    });
    return () => handlers.forEach((off) => off());
  }, [ref]);
}
