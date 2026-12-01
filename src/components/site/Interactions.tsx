'use client';

/* Site-wide micro-interactions, by event delegation (one set of listeners for the
   whole document, so nothing is added per element):
     data-tilt        the element leans a few degrees toward the pointer
     data-spotlight   a soft light follows the pointer across the element
     .btn (and other pressables)  a ripple spreads from where it was pressed
   Mouse/pen only for tilt and spotlight; nothing at all with reduced motion.
   Everything is transform/opacity on top of the existing design: at rest, nothing changes. */

import { useEffect } from 'react';

const PRESSABLE = '.btn, .filter__btn, .stage__pause, .icon-btn, .nav__toggle, .back-to-top';
const MAX_TILT = 3.5; // degrees

export default function Interactions() {
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (reduce?.matches) return;

    let raf = 0;
    let lastTilt: HTMLElement | null = null;

    function onMove(e: PointerEvent) {
      if (e.pointerType === 'touch') return;
      const target = e.target as Element | null;
      if (!target?.closest) return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const spot = target.closest<HTMLElement>('[data-spotlight]');
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty('--sx', `${clientX - r.left}px`);
          spot.style.setProperty('--sy', `${clientY - r.top}px`);
        }
        const tilt = target.closest<HTMLElement>('[data-tilt]');
        if (lastTilt && lastTilt !== tilt) resetTilt(lastTilt);
        if (tilt) {
          const r = tilt.getBoundingClientRect();
          const x = (clientX - r.left) / r.width - 0.5;
          const y = (clientY - r.top) / r.height - 0.5;
          tilt.style.setProperty('--ry', `${(x * MAX_TILT * 2).toFixed(2)}deg`);
          tilt.style.setProperty('--rx', `${(-y * MAX_TILT * 2).toFixed(2)}deg`);
          lastTilt = tilt;
        }
      });
    }

    function resetTilt(el: HTMLElement) {
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    }

    function onLeaveDoc() {
      if (lastTilt) resetTilt(lastTilt);
      lastTilt = null;
    }

    function onDown(e: PointerEvent) {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(PRESSABLE);
      if (!el || el.matches(':disabled')) return;
      const r = el.getBoundingClientRect();
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.left = `${e.clientX - r.left}px`;
      dot.style.top = `${e.clientY - r.top}px`;
      dot.style.setProperty('--rs', String(Math.max(r.width, r.height) / 8));
      el.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove(), { once: true });
      window.setTimeout(() => dot.remove(), 900);
    }

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveDoc);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
    };
  }, []);

  return null;
}
