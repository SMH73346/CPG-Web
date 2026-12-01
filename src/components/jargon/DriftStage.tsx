'use client';

/* The navy "phrasebook" stage shared by Home, What we sell and About: chips drifting
   along ruled lines, with the heading beneath them (it points "above" at the chips). The pause button stops every chip (WCAG 2.2.2);
   pointing at or focusing a chip stops just that one. With reduced motion the chips
   sit still in a wrapped cloud and the button is hidden. */

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { PauseIcon, PlayIcon } from '../site/icons';

export default function DriftStage({
  speak,
  speakLabel,
  plain,
  lead,
  intro,
  actions,
  rows,
  fieldLabel,
  variant,
  onIteration,
  children,
}: {
  /** the cyber-speak half of the heading (mono, decodes on load); optional */
  speak?: ReactNode;
  /** what screen readers hear for it (the visual text scrambles as it decodes) */
  speakLabel?: string;
  /** the plain-English half */
  plain: string;
  lead?: ReactNode;
  /** more of the hero, inside the same section, below the heading (Home: the intro copy) */
  intro?: ReactNode;
  actions?: ReactNode;
  rows: number;
  fieldLabel: string;
  /** 'terms' = small jargon chips, 'cards' = people and services */
  variant: 'terms' | 'cards';
  onIteration?: (e: React.AnimationEvent<HTMLDivElement>) => void;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLElement>(null);
  const raf = useRef(0);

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
      className={`stage stage--${variant}`}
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
          onClick={() => setPaused((p) => !p)}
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
      >
        {children}
      </div>
      <div className="wrap stage__head">
        <h1 className="stage__title" id="s1-heading">
          {speak && (
            <>
              <span className="speak">
                <span className="visually-hidden">{speakLabel}</span>
                <span aria-hidden="true" data-decode="load" data-decode-ms="1100" data-decode-repeat="5000">
                  {speak}
                </span>
              </span>{' '}
            </>
          )}
          <span className="plain">{plain}</span>
        </h1>
      </div>
      </div>
      {intro}
    </section>
  );
}
