'use client';

/* "Been hacked?" pop-up: shows once per visit (browser tab session), 5s after the
   page has loaded (or after the intro animation, if it played). Closes on x / Esc / backdrop, traps focus, then returns focus.
   [CONFIRM with client: once per visit instead of on every page load] */

import { useCallback, useEffect, useRef, useState } from 'react';
import { INTRO_DONE, introIsOn } from '@/lib/intro';
import { LEGAL } from '@/data/legal';
import { CloseIcon, ShieldSmallIcon } from './icons';

const KEY = 'cpg-hack-seen';

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {}
}

export default function HackModal() {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    const el = lastFocus.current as HTMLElement | null;
    lastFocus.current = null;
    if (el && typeof el.focus === 'function') el.focus({ preventScroll: true });
  }, []);

  // open 5s after load, once per visit
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const later = () => {
      if (seen()) return;
      timer = setTimeout(() => {
        markSeen();
        lastFocus.current = document.activeElement;
        setOpen(true);
      }, 5000);
    };
    if (introIsOn()) window.addEventListener(INTRO_DONE, later, { once: true });
    else if (document.readyState === 'complete') later();
    else window.addEventListener('load', later);
    return () => {
      window.removeEventListener('load', later);
      window.removeEventListener(INTRO_DONE, later);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    // wait a frame: the pop-up is still visibility:hidden in the render that opens it
    const raf = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    function onKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const f = modalRef.current.querySelectorAll<HTMLElement>('button, [href]');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onKeydown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKeydown);
    };
  }, [open, close]);

  return (
    <div
      ref={modalRef}
      className={`overlay sos-modal${open ? ' is-open' : ''}`}
      id="hack-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hack-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="sos-modal__card" role="document">
        <button ref={closeRef} className="icon-btn sos-modal__close" type="button" aria-label="Close" onClick={close}>
          <CloseIcon />
        </button>
        <span className="sos-modal__pulse" aria-hidden="true">
          <ShieldSmallIcon />
        </span>
        <h2 className="sos-modal__title" id="hack-modal-title">
          Been hacked?
        </h2>
        <p className="sos-modal__text">24-hour emergency helpline</p>
        <a className="sos-modal__phone" href={LEGAL.helplineHref}>
          {LEGAL.helpline}
        </a>
        <p className="sos-modal__small">Free advice to get you out of trouble</p>
      </div>
    </div>
  );
}
