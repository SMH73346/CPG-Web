'use client';

/* Letter-by-letter reveal for a heading: every letter fades and un-blurs in order,
   start to end, across all the parts (parts marked instant are simply there). Screen readers get the sentence once, as plain text;
   the animated letters are hidden from them. With reduced motion the text just shows.
   It replays each time the heading comes back into view (e.g. scrolling back up the page):
   it plays once half of it is on screen and resets only once it has left the screen completely,
   so hovering at the edge of the screen doesn't keep restarting it. */

import { Fragment, useEffect, useRef } from 'react';

export type RevealPart =
  /** instant: shown straight away, not letter by letter */
  | { text: string; className?: string; instant?: boolean }
  /** a line break shown from tablet width up (phones wrap naturally) */
  | { br: true };

export default function RevealText({ parts, label }: { parts: RevealPart[]; label: string }) {
  let ci = 0; // running letter index, so the delay carries on across parts
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      el.classList.add('is-in');
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.5) el.classList.add('is-in');
        else if (!e.isIntersecting) el.classList.remove('is-in');
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <span className="visually-hidden">{label}</span>
      <span ref={ref} className="reveal-text" aria-hidden="true">
        {parts.map((part, pi) => {
          // the space (in the previous part's font) keeps the words apart on phones, where the break is hidden;
          // desktop drops it at the line end
          if ('br' in part)
            return (
              <Fragment key={pi}>
                <span className={(parts[pi - 1] as { className?: string } | undefined)?.className}> </span>
                <br className="br-md" />
              </Fragment>
            );
          if (part.instant) {
            return (
              <span key={pi} className={part.className}>
                {part.text}
              </span>
            );
          }
          const words = part.text.split(' ');
          return (
            <span key={pi} className={part.className}>
              {words.map((word, wi) => (
                <Fragment key={wi}>
                  {wi > 0 && ' '}
                  <span className="reveal-text__word">
                    {[...word].map((ch, k) => (
                      <span key={k} className="reveal-text__ch" style={{ '--ci': ci++ } as React.CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                </Fragment>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}
