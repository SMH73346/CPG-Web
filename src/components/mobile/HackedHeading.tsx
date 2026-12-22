'use client';

/* Mobile protection heading (client, 21 Dec 2026): the Home page's heading animation.
   On load it stays hidden until Mrs Smith's chips have settled (waitMs). Then, every 5 seconds as on Home,
   both blue lines scramble into place together (same scramble and speed as Home, 1.1 s); while they do,
   "HACKED." (white) is hidden, and once they're done it comes into focus with its red and blue ghosts.
   The words stay in the page the whole time for screen readers (only hidden from view).
   Stops while the stage is paused, off screen or in a background tab; with reduced motion
   everything simply shows, still. */

import { useEffect, useRef, useState } from 'react';
import { decode } from '@/lib/decode';

const SPEAK = 'GOOD MORNING, MRS SMITH, YOUR MOBILE PHONE HAS JUST BEEN';
const PLAIN = 'HACKED.';

const CYCLE_MS = 5000; // as on Home
const DECODE_MS = 1100; // as on Home
const GLITCH_MS = 1200; // HACKED. coming into focus (features.css)

type Phase = 'shown' | 'hidden' | 'glitch';

/** waitMs: how long the chips take to arrive on load; the heading stays hidden until then */
export default function HackedHeading({ waitMs = 0 }: { waitMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>('hidden');

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const stage = el.closest('.stage');
    let timers: number[] = [];
    let stop = () => {};
    let inView = true;

    function round() {
      const paused = stage?.querySelector('.drift.is-paused');
      if (!inView || document.hidden || paused) {
        setPhase('shown'); // no animation this time, but never leave the heading without its last word
        return;
      }
      timers.forEach(window.clearTimeout);
      setPhase('hidden');
      stop = decode(el!, DECODE_MS);
      timers = [
        window.setTimeout(() => setPhase('glitch'), DECODE_MS + 150),
        window.setTimeout(() => setPhase('shown'), DECODE_MS + 150 + GLITCH_MS),
      ];
    }

    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(el);

    // on load the heading waits, hidden (features.css), until the chips have settled; then the rounds begin
    let loop = 0;
    const start = window.setTimeout(() => {
      round();
      loop = window.setInterval(round, CYCLE_MS);
    }, waitMs + 60);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(loop);
      timers.forEach(window.clearTimeout);
      stop();
      io.disconnect();
    };
  }, [waitMs]);

  return (
    <>
      <span className="speak">
        <span className="visually-hidden">{SPEAK}</span>
        <span aria-hidden="true" ref={ref}>
          GOOD MORNING, MRS SMITH,
          <br className="br-md" /> YOUR MOBILE PHONE HAS JUST BEEN
        </span>
        {/* the space before HACKED. is in the blue words' font, so it matches the gaps between them */}{' '}
      </span>
      {/* the white word ends the second line (client, 21 Dec 2026) */}
      <span className="plain">
        <span className={`hacked-line is-${phase}`} data-text={PLAIN}>
          {PLAIN}
        </span>
      </span>
    </>
  );
}
