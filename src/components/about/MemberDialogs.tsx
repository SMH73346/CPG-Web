import { CloseIcon } from '../site/icons';
import { TEAM, TEAM_DIALOG_ORDER } from '@/data/team';
import MemberAvatar from './MemberAvatar';

/** One native <dialog> per team member (opened from the drifting chips and the team grid). */
export default function MemberDialogs() {
  return (
    <>
      {TEAM_DIALOG_ORDER.map((id) => {
        const m = TEAM[id];
        const first = m.name.split(' ')[0];
        return (
          <dialog key={id} className="sheet" id={`tm-${id}`} aria-labelledby={`tm-${id}-title`}>
            <div className="sheet__card">
              <form method="dialog">
                <button className="icon-btn sheet__close" aria-label="Close">
                  <CloseIcon />
                </button>
              </form>
              <div className="sheet__head">
                <MemberAvatar member={m} size="xl" />
                <div>
                  <h2 className="sheet__title" id={`tm-${id}-title`}>
                    {m.name}
                  </h2>
                  <p className="sheet__sub">{m.role}</p>
                  {m.company && <p className="sheet__meta">{m.company}</p>}
                </div>
              </div>
              {m.bio.map((para) => (
                <p key={para} className="sheet__text">
                  {para}
                </p>
              ))}
              {m.credentials && (
                <>
                  <h3 className="sheet__label">Credentials</h3>
                  <ul className="ticks ticks--compact">
                    {m.credentials.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              <h3 className="sheet__label">Talk to {first} about</h3>
              <ul className="tags">
                {m.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </dialog>
        );
      })}
    </>
  );
}
