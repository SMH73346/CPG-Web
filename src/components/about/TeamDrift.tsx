'use client';

/* Who we are stage: the team as chips drifting down ruled columns, top to bottom (client choice, Dec 2026);
   click one for that person's profile. Column layout: fallSlot() in lib/drift.ts, looks: .stage--fall in site.css. */

import { TEAM } from '@/data/team';
import { fallSlot } from '@/lib/drift';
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

/* phones (client, Dec 2026) */
const HEADING_PHONE = 'The Big Reveal. Tap any of the icons above, and you can see who they really are.';
const HEADING_PHONE_PARTS: RevealPart[] = [
  { text: 'The Big Reveal.', className: 'plain', instant: true },
  { text: ' Tap any of the icons above, and you can see who they really are.', className: 'speak' },
];

export default function TeamDrift({ intro }: { intro?: React.ReactNode }) {
  return (
    <DriftStage
      variant="cards"
      fall
      intro={intro}
      rows={ROWS}
      fieldLabel="Our team: select a person to see who they are and what they do"
      titleClass="stage__title--reveal"
      title={
        <>
          <span className="not-phone">
            <RevealText parts={HEADING_PARTS} label={HEADING} />
          </span>
          <span className="only-phone">
            <RevealText parts={HEADING_PHONE_PARTS} label={HEADING_PHONE} />
          </span>
        </>
      }
    >
      {TEAM.map((m, i) => {
        const d = fallSlot(i, TEAM.length);
        return (
          <button
            key={m.id}
            className={`card-chip card-chip--${d.depth} card-chip--toned card-chip--${TONES[i % ROWS]}`}
            type="button"
            style={d.style}
            aria-haspopup="dialog"
            onClick={() => openDialog(`tm-${m.id}`)}
          >
            <MemberAvatar member={m} />
            <span className="card-chip__text">
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </span>
          </button>
        );
      })}
    </DriftStage>
  );
}
