import { CloseIcon } from '../site/icons';
import { TEAM } from '@/data/team';
import MemberAvatar from './MemberAvatar';

/** One native <dialog> per team member (opened from the drifting chips). */
export default function MemberDialogs() {
  return (
    <>
      {TEAM.map((m) => {
        const first = m.name.split(' ')[0];
        return (
          <dialog key={m.id} className="sheet" id={`tm-${m.id}`} aria-labelledby={`tm-${m.id}-title`}>
            <div className="sheet__card">
              <form method="dialog">
                <button className="icon-btn sheet__close" aria-label="Close">
                  <CloseIcon />
                </button>
              </form>
              <div className="sheet__head">
                <MemberAvatar member={m} size="xl" />
                <div>
                  <h2 className="sheet__title" id={`tm-${m.id}-title`}>
                    {m.name}
                  </h2>
                  <p className="sheet__sub">{m.role}</p>
                  {m.company && <p className="sheet__meta">{m.company}</p>}
                </div>
              </div>
              <p className="sheet__text">{m.bio}</p>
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
