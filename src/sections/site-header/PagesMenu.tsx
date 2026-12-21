import { useCallback, useRef, useState, type FocusEvent } from 'react';
import type { PagesMenu as Menu } from './content';
import { useDismiss, type DismissReason } from './use-dismiss';

interface Props {
  /** Id of the panel (the button's aria-controls). */
  menuId: string;
  /** Trigger label and the link columns. */
  menu: Menu;
}

/** How long the pointer may be outside the trigger and panel before the menu closes (ms). */
const CLOSE_DELAY_MS = 160;

/** True for a mouse or pen that can hover; touch opens the menu by tapping instead. */
const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--color-accent,#4f46e5)';

/**
 * The desktop "All Pages" trigger and its dark three-column panel. The panel
 * morphs open (Stripe style): its clipped box grows from a narrow strip under
 * the trigger to full size while the links fade in a beat later. Opens on
 * hover (mouse) or click/Enter; Escape, a click outside or focus leaving the
 * menu closes it (Escape returns focus to the trigger).
 */
export default function PagesMenu({ menuId, menu }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  /** True while the menu is open because the mouse hovered the trigger, so the click that usually follows keeps it open. */
  const openedByHover = useRef(false);
  const [open, setOpen] = useState(false);

  const show = () => {
    window.clearTimeout(timer.current);
    if (!open) openedByHover.current = true;
    setOpen(true);
  };
  const onClick = () => {
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen(!open);
  };
  const hideSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      openedByHover.current = false;
      setOpen(false);
    }, CLOSE_DELAY_MS);
  };

  const onDismiss = useCallback((reason: DismissReason) => {
    openedByHover.current = false;
    setOpen(false);
    if (reason === 'escape') buttonRef.current?.focus({ preventScroll: true });
  }, []);
  useDismiss(open, wrapRef, onDismiss);

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!wrapRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div
      ref={wrapRef}
      onPointerEnter={(event) => event.pointerType === 'mouse' && canHover() && show()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && hideSoon()}
      onBlur={onBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={onClick}
        className={`group/pages flex cursor-pointer items-center gap-[11px] border-none bg-transparent p-0 [font-family:inherit] text-base leading-[1.7] font-normal tracking-[-0.3px] text-(--color-ink,#090c1c) transition-colors duration-200 hover:text-(--color-accent,#4f46e5) aria-expanded:text-(--color-accent,#4f46e5) ${focusRing}`}
      >
        {menu.label}
        <svg
          viewBox="0 0 16 16"
          width="16"
          height="16"
          aria-hidden="true"
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-aria-expanded/pages:rotate-180 motion-reduce:transition-none"
        >
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/*
        Centred under the whole nav (the nav is the containing block). Closed, it is
        clipped to a thin strip and invisible; open, the clip grows to the full box.
        The ::before strip bridges the 36px gap so the pointer can travel to the panel.
      */}
      <div
        id={menuId}
        data-open={open ? '' : undefined}
        onPointerEnter={(event) => event.pointerType === 'mouse' && show()}
        className="pointer-events-none invisible absolute top-[calc(100%_+_36px)] left-1/2 z-10 -translate-x-1/2 -translate-y-2 rounded-[10px] bg-[#151514] p-6 text-white opacity-0 [clip-path:inset(0_32%_92%_32%_round_10px)] [transition:clip-path_0.42s_cubic-bezier(0.22,1,0.36,1),translate_0.42s_cubic-bezier(0.22,1,0.36,1),opacity_0.2s_ease,visibility_0.42s] before:absolute before:inset-x-0 before:-top-9 before:h-9 before:content-[''] data-open:pointer-events-auto data-open:visible data-open:translate-y-0 data-open:opacity-100 data-open:[clip-path:inset(0_0_0_0_round_10px)] motion-reduce:transition-none"
      >
        <div className="flex items-start gap-14 opacity-0 [transition:opacity_0.25s_ease] in-data-open:opacity-100 in-data-open:delay-100 motion-reduce:transition-none">
          {menu.columns.map((column, index) => (
            <ul key={index} className="m-0 grid list-none gap-2.5 p-0" role="list">
              {column.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block text-base leading-[1.7] whitespace-nowrap text-white no-underline transition-opacity duration-200 hover:opacity-65 ${focusRing}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
