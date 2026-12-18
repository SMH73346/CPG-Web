'use client';

/* Mobile phone protection stage: Mrs Smith's stolen details as chips drifting down ruled columns, top to bottom
   (same stage as Who we are); click one to see how the hacker got it. */

import { LEAKS, LEAK_CHIPS } from '@/data/mrs-smith';
import { fallSlot } from '@/lib/drift';
import DriftStage from '../jargon/DriftStage';
import { openDialog } from '../site/DialogBackdrop';
import LeakIcon from './LeakIcon';

const ROWS = 5;
/* the Home chips' colourways, one per column, in the same order as Who we are */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue'];
const AVATAR_TONES = [1, 2, 3, 4, 2];

/* The heading (client, Dec 2026), the same two voices as Home: the cyber-speak half in blue mono
   scrambles into place on load and again every few seconds; the plain-English half is white. */
const SPEAK = 'GOOD MORNING, MRS SMITH, YOUR MOBILE PHONE HAS BEEN';
const PLAIN = 'WELL AND TRULY HACKED.';

export default function HackedDrift({ intro, effect = false }: { intro?: React.ReactNode; effect?: boolean }) {
  return (
    <DriftStage
      variant="cards"
      fall
      intro={intro}
      rows={ROWS}
      fieldLabel="Mrs Smith’s stolen details: select one to see how the hacker got it"
      titleClass="stage__title--hacked"
      speak={
        <>
          GOOD MORNING, MRS SMITH,
          <br className="br-md" /> YOUR MOBILE PHONE HAS BEEN
        </>
      }
      speakLabel={SPEAK}
      speakBreak
      plain={
        effect ? (
          // v2: the words glitch like a screen being taken over
          <span className="glitch" data-text={PLAIN}>
            {PLAIN}
          </span>
        ) : (
          PLAIN
        )
      }
    >
      {/* v2: a red scan line sweeps down the stage, "copying" whatever it passes */
      effect && (
        <div className="intercept" aria-hidden="true">
          <span className="intercept__label">Copying…</span>
        </div>
      )}
      {LEAK_CHIPS.map((leak, i) => {
        const d = fallSlot(i, LEAK_CHIPS.length);
        // phones hide the two repeats, so their two columns are spaced for the eight details alone
        const phone = fallSlot(i, LEAKS.length).style as Record<string, string | number>;
        const style = { ...d.style, '--c2': phone['--c2'], '--d2': phone['--d2'], '--p2': phone['--p2'] } as React.CSSProperties;
        return (
          <button
            key={`${leak.id}-${i}`}
            className={`card-chip card-chip--leak${i >= 8 ? ' card-chip--dup' : ''} card-chip--${d.depth} card-chip--toned card-chip--${TONES[i % ROWS]}`}
            type="button"
            style={style}
            aria-haspopup="dialog"
            // the repeated chips are for looks only: screen readers and keyboards meet each detail once
            {...(i >= 8 ? { tabIndex: -1, 'aria-hidden': true } : {})}
            onClick={() => openDialog(`leak-${leak.id}`)}
          >
            <span className={`avatar avatar--md avatar--tone${AVATAR_TONES[i % ROWS]}`} aria-hidden="true">
              <LeakIcon name={leak.icon} />
            </span>
            <span className="card-chip__text">
              <strong>{leak.label}</strong>
              {leak.value && <span>{leak.value}</span>}
            </span>
          </button>
        );
      })}
    </DriftStage>
  );
}
