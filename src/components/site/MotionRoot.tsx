'use client';

/* Scroll-linked motion for the whole page, driven by data attributes in the markup:
     data-reveal      the element rises in when it enters the viewport
     data-stagger     its children rise in one after another (data-stagger="40" = ms apart)
     data-inview      just gets .is-in (meters fill, lines draw)
     data-decode      "load": text scrambles into place on page load; "view": when scrolled to
     data-decode-repeat  ms between repeats; the text keeps decoding while it is on screen
   Without JavaScript or with reduced motion, everything is simply shown. */

import { useEffect } from 'react';
import { decode } from '@/lib/decode';

const WATCHED = '[data-reveal], [data-stagger], [data-inview], [data-decode="view"]:not([data-decode-repeat])';

export default function MotionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(WATCHED));
    const stops: (() => void)[] = [];

    // number the children of every stagger group
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
      const gap = Number(group.dataset.stagger) || 80;
      Array.from(group.children).forEach((child, i) => {
        (child as HTMLElement).style.setProperty('--d', `${Math.min(i, 14) * gap}ms`);
      });
    });

    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const run = (el: HTMLElement) => {
      el.classList.add('is-in');
      if (el.dataset.decode) stops.push(decode(el, Number(el.dataset.decodeMs) || 800));
    };

    // text that decodes as the page loads
    const loadTimer = window.setTimeout(() => {
      // (looping text is started by the loop observer below instead)
      document.querySelectorAll<HTMLElement>('[data-decode="load"]:not([data-decode-repeat])').forEach(run);
    }, 120);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          run(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    targets.forEach((el) => io.observe(el));

    // text that keeps decoding, on a loop, but only while it is on screen
    const loops = new Map<Element, number>();
    const loopIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          window.clearInterval(loops.get(el));
          loops.delete(el);
          if (!e.isIntersecting) continue;
          const ms = Number(el.dataset.decodeMs) || 800;
          run(el);
          loops.set(
            el,
            window.setInterval(() => {
              // a background tab keeps the timer but pauses the animation: skip those runs
              if (!document.hidden) stops.push(decode(el, ms));
            }, Number(el.dataset.decodeRepeat) || 5000),
          );
        }
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll<HTMLElement>('[data-decode-repeat]').forEach((el) => loopIo.observe(el));

    return () => {
      window.clearTimeout(loadTimer);
      loopIo.disconnect();
      loops.forEach((id) => window.clearInterval(id));
      io.disconnect();
      stops.forEach((stop) => stop());
    };
  }, []);

  return null;
}
