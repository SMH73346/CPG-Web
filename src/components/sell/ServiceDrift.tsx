'use client';

/* What we sell stage: every service as a drifting chip. 10 on screen at a time
   (5 ruled lines x 2). Services not on screen wait in a queue; a chip finishing its lap
   (off-screen, invisible) hands its service to the back of the queue and takes the
   next one. With reduced motion every service is shown.
   Clicking a chip scrolls to that service in the list below and highlights it (no pop-up). */

import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '@/data/sell-services';
import type { Service } from '@/data/types';
import { driftSlot } from '@/lib/drift';
import DriftStage from '../jargon/DriftStage';
import { useServices } from './ServiceContext';
import ServiceIcon from './ServiceIcon';

const ROWS = 5;
/* the Home chips' colourways, one per row, in the same order */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue'];
const BY_ID: Record<string, Service> = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
const ON_SCREEN = Math.min(ROWS * 2, SERVICES.length);
const INITIAL_SLOTS = SERVICES.slice(0, ON_SCREEN).map((s) => s.id);
const INITIAL_QUEUE = SERVICES.slice(ON_SCREEN).map((s) => s.id);
const ALL = SERVICES.map((s) => s.id);

const PRESS = (
  <>
    <span className="not-phone">Click on</span>
    <span className="only-phone">Press</span>
  </>
);

export default function ServiceDrift({ intro }: { intro?: React.ReactNode }) {
  const { spotlightService } = useServices();
  const slotsRef = useRef<string[]>(INITIAL_SLOTS);
  const [slots, setSlots] = useState<string[]>(INITIAL_SLOTS);
  const queue = useRef<string[]>([...INITIAL_QUEUE]);

  useEffect(() => {
    // no animation = no swapping, so every service is shown
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const raf = requestAnimationFrame(() => {
      slotsRef.current = ALL;
      queue.current = [];
      setSlots(ALL);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  function onIteration(e: React.AnimationEvent<HTMLDivElement>) {
    const chip = e.target as HTMLElement;
    if (!queue.current.length || !chip.classList.contains('card-chip')) return;
    if (chip === document.activeElement || chip.matches(':hover')) return;
    const idx = Number(chip.dataset.idx);
    if (Number.isNaN(idx)) return;
    queue.current.push(slotsRef.current[idx]);
    const next = [...slotsRef.current];
    next[idx] = queue.current.shift()!;
    slotsRef.current = next;
    setSlots(next);
  }

  return (
    <DriftStage
      variant="cards"
      intro={intro}
      rows={ROWS}
      fieldLabel="Everything we sell: select a service to find it in the list below"
      onIteration={onIteration}
      /* the heading lands in three beats: line 1 at once, then the rest of the blue text,
         then the white punchline "from us." (timings in site.css, "What we sell heading") */
      titleClass="stage__title--punch"
      replayTitle /* plays again each time the heading scrolls back into view */
      speakDecode={false} /* scramble off (Dec 2026); delete this line to bring it back */
      speak={
        <>
          <span className="punch-1">{PRESS} any product above,</span> <br className="br-md" />
          <span className="punch-2">
            and we’ll tell you why it is better <br className="br-md" />
            to buy it
          </span>
        </>
      }
      speakLabel={<>{PRESS} any product above, and we’ll tell you why it is better to buy it</>}
      plain="from us."
    >
      {slots.map((id, i) => {
        const s = BY_ID[id];
        const d = driftSlot(i, ROWS, 2, 56);
        return (
          <button
            key={i}
            type="button"
            className={`card-chip card-chip--${d.depth} card-chip--toned card-chip--${TONES[i % ROWS]}`}
            aria-controls={`svc-${s.id}`}
            data-idx={i}
            data-slot={d.slot}
            style={d.style}
            onClick={() => spotlightService(s.id)}
          >
            <span className={`avatar avatar--md avatar--tone${s.tone}`} aria-hidden="true">
              <ServiceIcon name={s.icon} />
            </span>
            <span className="card-chip__text">
              <strong>{s.name}</strong>
              {s.sub && <span>{s.sub}</span>}
            </span>
          </button>
        );
      })}
    </DriftStage>
  );
}
