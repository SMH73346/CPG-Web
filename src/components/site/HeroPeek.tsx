'use client';

/* Hero: size --hero-peek to the real distance from the animation's bottom edge to
   the bottom of the h1's FIRST line, so one headline line sits above the fold. */

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function HeroPeek() {
  const pathname = usePathname();

  useEffect(() => {
    const anim = document.querySelector('#s1 .col-60');
    const h1 = document.getElementById('s1-heading');
    if (!anim || !h1) return;
    const root = document.documentElement;
    function fit() {
      const lineH = parseFloat(getComputedStyle(h1!).lineHeight) || h1!.getBoundingClientRect().height;
      const peek = h1!.getBoundingClientRect().top + lineH - anim!.getBoundingClientRect().bottom + 16;
      root.style.setProperty('--hero-peek', Math.ceil(peek) + 'px');
    }
    fit();
    window.addEventListener('resize', fit);
    let alive = true;
    document.fonts?.ready.then(() => alive && fit());
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    ro?.observe(h1);
    return () => {
      alive = false;
      window.removeEventListener('resize', fit);
      ro?.disconnect();
      root.style.removeProperty('--hero-peek');
    };
  }, [pathname]);

  return null;
}
