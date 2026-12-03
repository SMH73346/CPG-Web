'use client';

/* About: everyone at once, for people who'd rather not chase moving chips. */

import { TEAM, TEAM_DIALOG_ORDER } from '@/data/team';
import { openDialog } from '../site/DialogBackdrop';
import MemberAvatar from './MemberAvatar';

export default function TeamGrid() {
  return (
    <ul className="team-grid" data-stagger="60">
      {TEAM_DIALOG_ORDER.map((id) => {
        const m = TEAM[id];
        return (
          <li key={id}>
            <button className="person" type="button" aria-haspopup="dialog" onClick={() => openDialog(`tm-${id}`)}>
              <MemberAvatar member={m} size="lg" />
              <span className="person__name">{m.name}</span>
              <span className="person__role">{m.role}</span>
              {m.company && <span className="person__co">{m.company}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
