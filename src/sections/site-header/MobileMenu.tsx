import { useCallback, useEffect, useRef, useState } from 'react';
import type { Link, PagesMenu } from './content';
import { useDismiss, type DismissReason } from './use-dismiss';

interface Props {
  /** Id of the drawer (the burger's aria-controls). */
  drawerId: string;
  /** "All Pages" label and its link columns (listed as one column here). */
  menu: PagesMenu;
  /** The header's plain links. */
  links: Link[];
  /** Call-to-action button at the bottom of the drawer; null hides it. */
  cta: Link | null;
}

/** Matches the drawer's slide (duration-[400ms] below). */
const DRAWER_MS = 400;

function prefersReducedMotion(): boolean {
  return navigator.webdriver || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4f46e5)';

/**
 * Below 1024px: the burger and the drawer it opens from the right. The burger
 * stays above the drawer and turns into a cross that closes it. Inside, the
 * "All Pages" toggle opens its list with a height animation. Escape, the
 * burger, the backdrop or a link click closes the drawer; focus returns to the
 * burger. The page does not scroll while the drawer is open.
 */
export default function MobileMenu({ drawerId, menu, links, cta }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  /** The visitor's intent. */
  const [open, setOpen] = useState(false);
  /** The drawer is in the page (not `hidden`); lags `open` while it slides out. */
  const [shown, setShown] = useState(false);
  /** The drawer has slid in; lags `shown` by two frames so the slide runs. */
  const [slid, setSlid] = useState(false);
  /** The "All Pages" list inside the drawer is open. */
  const [pagesOpen, setPagesOpen] = useState(false);

  useEffect(() => {
    headerRef.current = buttonRef.current?.closest('header') ?? null;
  }, []);

  useEffect(() => {
    if (open) {
      setShown(true);
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setSlid(true));
      });
      const root = document.documentElement;
      const overflow = root.style.overflow;
      root.style.overflow = 'hidden';
      return () => {
        cancelAnimationFrame(frame);
        root.style.overflow = overflow;
      };
    }
    setSlid(false);
    const timer = window.setTimeout(() => setShown(false), prefersReducedMotion() ? 0 : DRAWER_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Move focus into the drawer once it is in the page.
  useEffect(() => {
    if (slid) drawerRef.current?.querySelector<HTMLElement>('button, a')?.focus({ preventScroll: true });
  }, [slid]);

  // Close when the viewport grows into the desktop layout.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) window.setTimeout(() => buttonRef.current?.focus({ preventScroll: true }));
  }, []);
  const onDismiss = useCallback((reason: DismissReason) => close(reason === 'escape'), [close]);
  useDismiss(open, headerRef, onDismiss);

  const pagesId = `${drawerId}-pages`;
  const linkClass = `block py-[5px] text-base leading-[1.7] tracking-[-0.3px] text-(--color-ink,#090c1c) no-underline transition-colors duration-200 hover:text-(--color-accent,#4f46e5) ${focusRing}`;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => (open ? close(false) : setOpen(true))}
        className={`group/burger -mr-[7px] grid size-11 cursor-pointer place-items-center rounded-(--radius-pill,999px) border-none bg-transparent p-0 text-(--color-ink,#090c1c) ${focusRing}`}
      >
        <svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true" className="overflow-visible">
          {[8, 15, 22].map((y, index) => (
            <line
              key={y}
              x1="5"
              x2="25"
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className={[
                'origin-center [transform-box:fill-box] transition-[rotate,translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                index === 0 && 'group-aria-expanded/burger:translate-y-[7px] group-aria-expanded/burger:rotate-45',
                index === 1 && 'group-aria-expanded/burger:opacity-0',
                index === 2 && 'group-aria-expanded/burger:-translate-y-[7px] group-aria-expanded/burger:-rotate-45',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </svg>
      </button>
      {/* Backdrop (visible where the drawer is narrower than the screen). Both sit under the header row (-z-1). */}
      <div
        hidden={!shown}
        aria-hidden="true"
        onClick={() => close(false)}
        className={`fixed inset-0 -z-1 bg-[color-mix(in_srgb,var(--color-ink,#090c1c)_32%,transparent)] transition-opacity duration-[400ms] motion-reduce:transition-none ${slid ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        ref={drawerRef}
        id={drawerId}
        hidden={!shown}
        data-open={slid ? '' : undefined}
        onClick={(event) => (event.target as HTMLElement).closest('a') && close(false)}
        className="fixed inset-y-0 right-0 -z-1 flex w-full max-w-[26rem] translate-x-full flex-col overflow-y-auto bg-(--color-bg,#ffffff) px-5 pt-[88px] pb-8 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-open:translate-x-0 motion-reduce:transition-none min-[810px]:px-[30px] min-[810px]:pt-[100px]"
      >
        <nav aria-label="Mobile">
          <button
            type="button"
            aria-expanded={pagesOpen}
            aria-controls={pagesId}
            onClick={() => setPagesOpen(!pagesOpen)}
            className={`group/pages flex w-full cursor-pointer items-center justify-between border-none bg-transparent px-0 py-[5px] text-left [font-family:inherit] text-base leading-[1.7] font-medium tracking-[-0.3px] text-(--color-ink,#090c1c) ${focusRing}`}
          >
            {menu.label}
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              className="transition-transform duration-300 group-aria-expanded/pages:rotate-180 motion-reduce:transition-none"
            >
              <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div
            id={pagesId}
            className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${pagesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
          >
            <div className="min-h-0 overflow-hidden" inert={!pagesOpen}>
              <ul className="m-0 grid list-none gap-0 py-1 pl-4 [&_a]:text-(--color-ink-muted,#484d67)" role="list">
                {menu.columns.flat().map((link) => (
                  <li key={link.label}>
                    <a className={linkClass} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="m-0 grid list-none p-0" role="list">
            {links.map((link) => (
              <li key={link.label}>
                <a className={linkClass} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {cta && (
          <a
            href={cta.href}
            className={`mt-6 inline-flex h-[54px] items-center justify-center rounded-[28px] bg-[linear-gradient(180deg,var(--color-btn-from,#4c5064)_0%,var(--color-btn-to,#07080e)_100%)] px-8 text-base leading-[1.7] font-medium tracking-[-0.3px] text-white no-underline min-[810px]:hidden ${focusRing}`}
          >
            {cta.label}
          </a>
        )}
      </div>
    </>
  );
}
