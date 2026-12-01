'use client';

/* What we sell stage: every service as a drifting chip. 10 on screen at a time
   (5 ruled lines x 2). Services not on screen wait in a queue; a chip finishing its lap
   (off-screen, invisible) hands its service to the back of the queue and takes the
   next one. With reduced motion every service is shown. */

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

export default function ServiceDrift({ intro }: { intro?: React.ReactNode }) {
  const { openService } = useServices();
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
      fieldLabel="Everything we sell: select a service to see what it is"
      onIteration={onIteration}
      speak="Click on any product above,"
      speakLabel="Click on any product above,"
      plain="and we will tell you why it is better to buy it from us."
    >
      {slots.map((id, i) => {
        const s = BY_ID[id];
        const d = driftSlot(i, ROWS, 2, 56);
        return (
          <button
            key={i}
            type="button"
            className={`card-chip card-chip--${d.depth} card-chip--toned card-chip--${TONES[i % ROWS]}`}
            aria-haspopup="dialog"
            data-idx={i}
            data-slot={d.slot}
            style={d.style}
            onClick={() => openService(s)}
          >
            <span className={`avatar avatar--md avatar--tone${s.tone}`} aria-hidden="true">
              <ServiceIcon name={s.icon} />
            </span>
            <span className="card-chip__text">
              <strong>{s.name}</strong>
              <span>{s.provider}</span>
            </span>
          </button>
        );
      })}
    </DriftStage>
  );
}
