import { useEffect, type RefObject } from 'react';

/**
 * Contact form for the section that contains `ref`: on submit it sets
 * `aria-invalid` on every field (the markup turns invalid fields red with
 * `aria-invalid:` classes) and focuses the first bad one. In demo mode
 * (`data-demo="true"`, no `action`) it shows a thank-you line in
 * `[data-status]` instead of sending; with an action a valid form posts normally.
 */
export function useForm(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>('[data-section]');
    const form = root?.querySelector<HTMLFormElement>('form');
    const status = root?.querySelector<HTMLElement>('[data-status]');
    if (!form || !status) return;
    const onSubmit = (e: SubmitEvent) => {
      const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')];
      let firstBad: HTMLElement | null = null;
      for (const f of fields) {
        const ok = f.checkValidity();
        f.setAttribute('aria-invalid', String(!ok));
        if (!ok && !firstBad) firstBad = f;
      }
      if (firstBad) {
        e.preventDefault();
        status.textContent = 'Please fill in every field with a valid value.';
        firstBad.focus();
        return;
      }
      if (form.dataset.demo === 'true') {
        e.preventDefault();
        status.textContent = 'Thanks! Demo mode: nothing was sent. Set an endpoint to receive messages.';
        form.reset();
      }
    };
    form.addEventListener('submit', onSubmit);
    return () => form.removeEventListener('submit', onSubmit);
  }, [ref]);
}
