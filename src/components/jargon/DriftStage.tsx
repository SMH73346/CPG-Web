'use client';

/* The navy "phrasebook" stage shared by Home, What we sell and About: chips drifting
   along ruled lines, with the heading beneath them (it points "above" at the chips). The pause button stops every chip (WCAG 2.2.2);
   pointing at or focusing a chip stops its row or column. With reduced motion the chips
   sit still in a wrapped cloud and the button is hidden. */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { settle } from '@/lib/drift';
import { PauseIcon, PlayIcon } from '../site/icons';

export default function DriftStage({
  speak,
  speakLabel,
  speakMs = 1100,
  speakDecode = true,
  plain,
  speakBreak,
  title,
  titleClass,
  replayTitle,
  lead,
  intro,
  actions,
  rows,
  fieldLabel,
  variant,
  fall = false,
  hang = false,
  className,
  style,
  onIteration,
  children,
}: {
  /** the cyber-speak half of the heading (mono, decodes on load); optional */
  speak?: ReactNode;
  /** how long the scramble takes, in ms (default 1100) */
  speakMs?: number;
  /** false = no scramble, the cyber-speak text just sits there */
  speakDecode?: boolean;
  /** what screen readers hear for it (the visual text scrambles as it decodes) */
  speakLabel?: ReactNode;
  /** the plain-English half (may hold <br className="br-md" /> line breaks) */
  plain?: ReactNode;
  /** start the plain half on a new line (tablet and up) */
  speakBreak?: boolean;
  /** a custom heading that replaces speak/plain (Who we are: the letter-by-letter reveal) */
  title?: ReactNode;
  /** extra class on the <h1> (e.g. stage__title--reveal) */
  titleClass?: string;
  /** replay the heading's CSS animation each time it scrolls back into view: the <h1> gets .is-in
      once half of it is on screen, and loses it only once it has left the screen (as on Who we are) */
  replayTitle?: boolean;
  lead?: ReactNode;
  /** more of the hero, inside the same section, below the heading (Home: the intro copy) */
  intro?: ReactNode;
  actions?: ReactNode;
  rows: number;
  fieldLabel: string;
  /** 'terms' = small jargon chips, 'cards' = people and services */
  variant: 'terms' | 'cards';
  /** chips drift down columns, top to bottom, instead of along rows (Who we are) */
  fall?: boolean;
  /** chips arrive one by one and stay put, as a staircase (Mobile protection) */
  hang?: boolean;
  /** extra classes on the stage section */
  className?: string;
  style?: CSSProperties;
  onIteration?: (e: React.AnimationEvent<HTMLDivElement>) => void;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!replayTitle || !el) return;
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
  }, [replayTitle]);
  const raf = useRef(0);

  function togglePause() {
    // chips still arriving go straight to their place: frozen mid-way, the later ones would stay invisible
    if (hang && !paused) stageRef.current?.querySelectorAll('.card-chip').forEach(settle);
    setPaused(!paused);
  }

  // the chip last opened with a mouse or finger: closing its pop-up focuses it again, which must not hold its line
  const clicked = useRef<Element | null>(null);

  // hold the whole row or column of the chip in use: a chip that stops alone falls behind for good and gets run over
  function holdLine(e: React.SyntheticEvent<HTMLDivElement>) {
    if (hang) return; // these chips arrive once; holding one back would keep it out of sight
    const chips = [...e.currentTarget.children] as HTMLElement[];
    const canHover = window.matchMedia('(hover: hover)').matches; // after a tap, :hover sticks
    const inUse = chips.filter(
      (c) => (canHover && c.matches(':hover')) || (c !== clicked.current && c.matches(':focus-visible')),
    );
    // offsets ignore the drift itself, so equal ones mean the same row or column
    chips.forEach((c) =>
      c.toggleAttribute('data-held', inUse.some((u) => u.offsetTop === c.offsetTop && u.offsetLeft === c.offsetLeft)),
    );
  }

  // a soft spotlight follows a mouse pointer around the stage
  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${clientX - r.left}px`);
      el.style.setProperty('--my', `${clientY - r.top}px`);
    });
  }

  return (
    <section
      ref={stageRef}
      id="s1"
      className={`stage stage--${variant}${fall ? ' stage--fall' : ''}${hang ? ' stage--hang' : ''}${className ? ` ${className}` : ''}`}
      style={style}
      aria-labelledby="s1-heading"
      onPointerMove={onPointerMove}
    >
      {/* exactly one screen: chips, then the heading at the bottom */}
      <div className="stage__screen">
      <div className="wrap stage__bar">
        {lead && <p className="stage__lead">{lead}</p>}
        {actions && <div className="stage__actions">{actions}</div>}
        <button
          className="stage__pause"
          type="button"
          aria-pressed={paused}
          aria-label={paused ? 'Start the moving terms' : 'Pause the moving terms'}
          onClick={togglePause}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
          <span aria-hidden="true">{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
      <div
        className={`drift${paused ? ' is-paused' : ''}`}
        style={{ '--rows': rows } as CSSProperties}
        role="group"
        aria-label={fieldLabel}
        onAnimationIteration={onIteration}
        onPointerOver={holdLine}
        onPointerOut={holdLine}
        onFocus={holdLine}
        onBlur={holdLine}
        onClickCapture={(e) => {
          clicked.current = e.detail ? (e.target as Element).closest('button') : null; // detail 0 = keyboard
        }}
        onKeyUp={(e) => {
          if (e.key !== 'Tab') return;
          clicked.current = null; // on the keyboard now
          holdLine(e);
        }}
      >
        {children}
      </div>
      <div className="wrap stage__head">
        <h1 ref={titleRef} className={`stage__title${titleClass ? ` ${titleClass}` : ''}`} id="s1-heading">
          {title ?? (
            <>
          {speak && (
            <>
              <span className="speak">
                <span className="visually-hidden">{speakLabel}</span>
                <span
                  aria-hidden="true"
                  data-decode={speakDecode ? 'load' : undefined}
                  data-decode-ms={speakDecode ? speakMs : undefined}
                  data-decode-repeat={speakDecode ? '5000' : undefined}
                >
                  {speak}
                </span>
              </span>{' '}
              {speakBreak && <br className="br-md" />}
            </>
          )}
          {plain && <span className="plain">{plain}</span>}
            </>
          )}
        </h1>
      </div>
      </div>
      {intro}
    </section>
  );
}
