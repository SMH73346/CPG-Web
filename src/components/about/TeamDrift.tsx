'use client';

/* About stage: the team as drifting chips (5 ruled lines x 2); click one for that person's profile. */

import { TEAM, TEAM_CHIPS } from '@/data/team';
import { driftSlot } from '@/lib/drift';
import DriftStage from '../jargon/DriftStage';
import { openDialog } from '../site/DialogBackdrop';
import MemberAvatar from './MemberAvatar';

const ROWS = 5;
/* the Home chips' colourways, one per row, in the same order */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue'];

export default function TeamDrift({ intro }: { intro?: React.ReactNode }) {
  return (
    <DriftStage
      variant="cards"
      intro={intro}
      rows={ROWS}
      fieldLabel="Our team: select a person to see who they are and what they do"
      speak="Take your mouse, Click on any one of the Team."
      speakLabel="Take your mouse, Click on any one of the Team."
      plain="And you will see who they are and what they do."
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
