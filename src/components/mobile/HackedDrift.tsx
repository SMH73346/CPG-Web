'use client';

/* Mobile phone protection stage (client, 21 Dec 2026): Mrs Smith's stolen details make a staircase, top left to
   bottom right, one chip per column, each a step lower. On load they arrive from the top one by one
   (Name, Address, Postcode ...), and the heading below appears only once the last one has landed.
   Each chip slides down smoothly (yellow), and a red scan line sweeps down the stage.
   Click a chip to see how the hacker got it. */

import { LEAKS } from '@/data/mrs-smith';
import { settle } from '@/lib/drift';
import DriftStage from '../jargon/DriftStage';
import { openDialog } from '../site/DialogBackdrop';
import LeakIcon from './LeakIcon';
import HackedHeading from './HackedHeading';

const ROWS = 9;
/* The heading starts once the last chip has settled (client, 21 Dec 2026): that chip sets off at 0.25 s + 8 × 1.44 s
   and is in place about 2.5 s later. The stylesheet's fade-in uses the same number (--heading-wait). */
const HEADING_WAIT_MS = 15000;
/* the Home chips' colourways, taking turns */
const TONES = ['acid', 'blue', 'magenta', 'cloud'];
const AVATAR_TONES = [1, 2, 3, 4];

/** chip i: its place in the staircase (9 columns on wide screens, 3 on tablets, 2 on phones, reading order) */
function chipStyle(i: number) {
  return { '--i': i, '--c3': i % 3, '--c2': i % 2 } as React.CSSProperties;
}

/* The heading lives in HackedHeading: blue cyber-speak scrambles in, then HACKED. glitches in. */

export default function HackedDrift({ intro }: { intro?: React.ReactNode }) {
  return (
    <DriftStage
      variant="cards"
      hang
      className="stage--slide"
      intro={intro}
      rows={ROWS}
      fieldLabel="Mrs Smith’s stolen details: select one to see how the hacker got it"
      titleClass="stage__title--hacked"
      style={{ '--heading-wait': `${HEADING_WAIT_MS}ms` } as React.CSSProperties}
      title={<HackedHeading waitMs={HEADING_WAIT_MS} />}
    >
      {/* a red scan line sweeps down the stage, "copying" whatever it passes */}
      <div className="intercept" aria-hidden="true">
        <span className="intercept__label">Copying…</span>
      </div>
      {LEAKS.map((leak, i) => (
        <button
          key={leak.id}
          className={`card-chip card-chip--leak card-chip--toned card-chip--${TONES[i % TONES.length]}`}
          type="button"
          style={chipStyle(i)}
          aria-haspopup="dialog"
          // reached with the keyboard before it has arrived: show it at once
          onFocus={(e) => settle(e.currentTarget)}
          onClick={() => openDialog(`leak-${leak.id}`)}
        >
          <span className={`avatar avatar--md avatar--tone${AVATAR_TONES[i % AVATAR_TONES.length]}`} aria-hidden="true">
            <LeakIcon name={leak.icon} />
          </span>
          <span className="card-chip__text">
            <strong>{leak.text}</strong>
            <span>{leak.tag}</span>
          </span>
        </button>
      ))}
    </DriftStage>
  );
}
