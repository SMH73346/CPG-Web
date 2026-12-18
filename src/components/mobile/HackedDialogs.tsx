import Link from 'next/link';
import { LEAKS } from '@/data/mrs-smith';
import { CloseIcon } from '../site/icons';
import LeakIcon from './LeakIcon';

/** One native <dialog> per stolen detail: how the hacker got it, and what would have stopped it. */
export default function HackedDialogs() {
  return (
    <>
      {LEAKS.map((leak) => (
        <dialog key={leak.id} className="sheet sheet--leak" id={`leak-${leak.id}`} aria-labelledby={`leak-${leak.id}-title`}>
          <div className="sheet__card">
            <form method="dialog">
              <button className="icon-btn sheet__close" aria-label="Close">
                <CloseIcon />
              </button>
            </form>
            <div className="sheet__head">
              <span className="avatar avatar--xl avatar--tone4" aria-hidden="true">
                <LeakIcon name={leak.icon} />
              </span>
              <div>
                <p className="sheet__meta">How they got it</p>
                <h2 className="sheet__title" id={`leak-${leak.id}-title`}>
                  {leak.label.replace(/:$/, '')}
                </h2>
                {leak.value && <p className="sheet__sub leak-value">{leak.value}</p>}
              </div>
            </div>
            <p className="sheet__text">{leak.how}</p>
            <h3 className="sheet__label">What would have stopped it</h3>
            <p className="sheet__text">{leak.stop}</p>
            <p className="sheet__confirm">
              <span className="confirm">CONFIRM: draft wording, for the client to approve</span>
            </p>
            <Link className="btn btn--marker sheet__btn" href="/contact/?service=mobile-protection" data-close="">
              Talk to us now
            </Link>
          </div>
        </dialog>
      ))}
    </>
  );
}
