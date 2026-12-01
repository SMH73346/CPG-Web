'use client';

/* 404 stage: the words you meet when the web goes wrong, drifting like the Home chips
   (5 ruled lines x 3). A big outlined "404" sits behind them and keeps re-decoding. */

import { ERROR_TERMS } from '@/data/errors';
import { driftSlot } from '@/lib/drift';
import DriftStage from './DriftStage';
import { useJargon } from './JargonContext';

const ROWS = 5;
const PER_ROW = 3;
/* the Home chips' colourways, one per row */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue'];
const LABELS = Object.keys(ERROR_TERMS);

export default function ErrorDrift({ intro }: { intro?: React.ReactNode }) {
  const { openFor } = useJargon();

  return (
    <DriftStage
      variant="terms"
      rows={ROWS}
      fieldLabel="Web error terms: select one to see what it means in plain English"
      intro={intro}
      speak="HTTP 404: the requested resource could not be located on this server."
      speakLabel="HTTP 404: the requested resource could not be located on this server."
      plain="Translation: this page doesn’t exist."
    >
      <span className="ghost404" aria-hidden="true">
        <span data-decode="load" data-decode-ms="900" data-decode-repeat="4000">
          404
        </span>
      </span>
      {LABELS.map((label, i) => {
        const d = driftSlot(i, ROWS, PER_ROW, 52);
        return (
          <button
            key={label}
            type="button"
            className={`chip chip--${d.depth} chip--${TONES[i % ROWS]}`}
            data-slot={d.slot}
            style={d.style}
            aria-haspopup="dialog"
            onClick={(e) => openFor(label, e.currentTarget)}
          >
            {label}
          </button>
        );
      })}
    </DriftStage>
  );
}
