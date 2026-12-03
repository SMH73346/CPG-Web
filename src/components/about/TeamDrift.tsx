'use client';

/* About stage: the team as drifting chips (5 ruled lines x 2); click one for that person's profile. */

import { TEAM, TEAM_CHIPS } from '@/data/team';
import { driftSlot } from '@/lib/drift';
import DriftStage from '../jargon/DriftStage';
import { openDialog } from '../site/DialogBackdrop';
import RevealText, { type RevealPart } from '../site/RevealText';
import MemberAvatar from './MemberAvatar';

const ROWS = 5;
/* the Home chips' colourways, one per row, in the same order */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue'];

/* The heading (client copy, Dec 2026): "The Big Reveal!" is there at once (white, display font),
   then after a short beat the rest fades in letter by letter (sky-blue mono) */
const HEADING = 'The Big Reveal! Click on any of the team above, and you can see who they really are.';
const HEADING_PARTS: RevealPart[] = [
  { text: 'The Big Reveal!', className: 'plain', instant: true },
  { text: ' Click on', className: 'speak' },
  { br: true },
  { text: 'any of the team above, and you', className: 'speak' },
  { br: true },
  { text: 'can see who they really are.', className: 'speak' },
];

export default function TeamDrift({ intro }: { intro?: React.ReactNode }) {
  return (
    <DriftStage
      variant="cards"
      intro={intro}
      rows={ROWS}
      fieldLabel="Our team: select a person to see who they are and what they do"
      titleClass="stage__title--reveal"
      title={<RevealText parts={HEADING_PARTS} label={HEADING} />}
    >
      {TEAM_CHIPS.map(({ id }, i) => {
        const m = TEAM[id];
        const d = driftSlot(i, ROWS, 2, 58);
        return (
          <button
            key={id}
            className={`card-chip card-chip--${d.depth} card-chip--toned card-chip--${TONES[i % ROWS]}`}
            type="button"
            data-slot={d.slot}
            style={d.style}
            aria-haspopup="dialog"
            onClick={() => openDialog(`tm-${id}`)}
          >
            <MemberAvatar member={m} />
            <span className="card-chip__text">
              <strong>{m.name}</strong>
              <span>{m.chipRole}</span>
            </span>
          </button>
        );
      })}
    </DriftStage>
  );
}
