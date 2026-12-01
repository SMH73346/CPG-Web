'use client';

/* Fixed back-to-top button: shown once the hero (#s1) scrolls out of view,
   or always on pages without a hero. */

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('s1');
    if (!hero || !('IntersectionObserver' in window)) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver((entries) => setVisible(!entries[0].isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <button
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
