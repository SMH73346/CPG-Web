import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { CloseIcon } from '../site/icons';

/** Rich pop-ups for the services that have approved (sample) content. */
export default function ProductDialogs() {
  return (
    <>
      {PRODUCTS.map((p) => (
        <dialog key={p.id} className="sheet" id={p.id} aria-labelledby={`${p.id}-title`}>
          <div className="sheet__card">
            <form method="dialog">
              <button className="icon-btn sheet__close" aria-label="Close">
                <CloseIcon />
              </button>
            </form>
            <div className="sheet__head">
              <span className="avatar avatar--xl avatar--tone2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: p.icon }}
                />
              </span>
              <div>
                <p className="sheet__meta">{p.category}</p>
                <h2 className="sheet__title" id={`${p.id}-title`}>
                  {p.title}
                </h2>
              </div>
            </div>
            <p className="sheet__text sheet__text--lead">{p.line}</p>
            <h3 className="sheet__label">In plain English</h3>
            <p className="sheet__text">{p.text}</p>
            <h3 className="sheet__label">What&rsquo;s included</h3>
            <ul className="ticks">
              {p.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className="facts">
              <div>
                <dt>Good for</dt>
                <dd>{p.goodFor}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{p.price}</dd>
              </div>
              <div>
                <dt>Delivered by</dt>
                <dd>{p.deliveredBy}</dd>
              </div>
            </dl>
            <p className="sheet__confirm">
              <span className="confirm">SAMPLE CONTENT: CONFIRM what&rsquo;s included, price and who delivers it</span>
            </p>
            <Link className="btn btn--primary sheet__btn" href={`/contact/?service=${p.service}`} data-close="">
              Book a free consultation
            </Link>
          </div>
        </dialog>
      ))}
    </>
  );
}
