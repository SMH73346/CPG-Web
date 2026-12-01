'use client';

/* The translation: a dictionary entry for the chosen term. The headword arrives in
   cyber-speak (mono, scrambled) and settles into plain type, then a highlighter swipes
   across the plain-English definition. Closes on x / Esc / backdrop, traps focus,
   then returns focus to the chip. Reduced motion: no scramble, no swipe. */

import { Fragment, useEffect, useRef, useState } from 'react';
import { CloseIcon } from '../site/icons';
import { useJargon } from './JargonContext';

const FOCUSABLE = 'button, [href], [tabindex]:not([tabindex="-1"])';
/* letters and digits only, so the headword can't re-wrap while it scrambles */
const NOISE = 'ABCDEFGHKMNPRSTVXZ0123456789';

/** Scrambles `text` into place over ~600ms; returns the visible string and whether it is done. */
function useScramble(text: string, run: boolean) {
  const [shown, setShown] = useState(text);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (!run || !text) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const raf = requestAnimationFrame(() => {
        setShown(text);
        setDone(true);
      });
      return () => cancelAnimationFrame(raf);
    }
    let raf = 0;
    const start = performance.now();
    const length = 620;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / length);
      const fixed = Math.floor(t * text.length);
      let out = text.slice(0, fixed);
      for (let i = fixed; i < text.length; i++) {
        out += text[i] === ' ' ? ' ' : NOISE[Math.floor(Math.random() * NOISE.length)];
      }
      setShown(out);
      setDone(t >= 1);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, run]);

  return { shown: run ? shown : text, done: run ? done : true };
}

export default function ChipModal() {
  const { info, isOpen, labels, close } = useJargon();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const title = info?.title ?? '';
  const { shown, done } = useScramble(title, isOpen);

  useEffect(() => {
    if (!isOpen) return;
    // wait a frame: the pop-up is still visibility:hidden in the render that opens it
    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    function onKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const f = Array.from(modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (n) => !n.closest('[hidden]'),
        );
        if (!f.length) return;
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
  }, [isOpen, close]);

  const examples = info?.example ? ([] as (string | { label: string; text: string })[]).concat(info.example) : [];

  return (
    <div
      ref={modalRef}
      className={`overlay entry-modal${isOpen ? ' is-open' : ''}`}
      id="chip-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chip-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <article className={`entry${done ? ' is-settled' : ''}`} role="document">
        <button ref={closeRef} className="icon-btn entry__close" type="button" aria-label="Close" onClick={() => close()}>
          <CloseIcon />
        </button>

        <header className="entry__head">
          <h2 className="entry__word" id="chip-modal-title">
            <span className="visually-hidden">{title}</span>
            <span aria-hidden="true">{shown}</span>
          </h2>
          {info?.category && <p className="entry__class">{info.category}</p>}
        </header>

        <section className="entry__part">
          <h3 className="entry__label">{labels.def || 'Definition in plain English'}</h3>
          <p className="entry__def">
            <mark className="marker">{info?.definition}</mark>
          </p>
        </section>

        {examples.length > 0 && (
          <section className="entry__part">
            <h3 className="entry__label">{labels.eg || 'Real life example'}</h3>
            <p className="entry__eg">
              {examples.map((eg, i) =>
                typeof eg === 'string' ? (
                  <Fragment key={i}>{eg}</Fragment>
                ) : (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    <strong>{eg.label}: </strong>
                    {eg.text}
                  </Fragment>
                ),
              )}
            </p>
          </section>
        )}

        {labels.moreHref && (
          <p className="entry__more">
            {/* close the pop-up and let the link do its job */}
            <a className="text-link" href={labels.moreHref} onClick={() => close(false)}>
              {labels.moreText || 'Find out more'}
            </a>
          </p>
        )}
      </article>
    </div>
  );
}
