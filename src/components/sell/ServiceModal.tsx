'use client';

/* One pop-up, filled for services without their own dialog. */

import Link from 'next/link';
import { useServices } from './ServiceContext';
import { CloseIcon } from '../site/icons';
import ServiceIcon from './ServiceIcon';

export default function ServiceModal() {
  const { current: s } = useServices();
  // component CSS sets display on these rows, so hide them inline as well
  const hide = (on: boolean) => (on ? undefined : { display: 'none' });

  return (
    <dialog
      className="sheet"
      id="service-modal"
      aria-labelledby="service-modal-title"
    >
      <div className="sheet__card">
        <form method="dialog">
          <button className="icon-btn sheet__close" aria-label="Close">
            <CloseIcon />
          </button>
        </form>
        <div className="sheet__head">
          <span
            className={`avatar avatar--xl${s ? ` avatar--tone${s.tone}` : ''}`}
            data-f="icon"
            aria-hidden="true"
          >
            {s && <ServiceIcon name={s.icon} />}
          </span>
          <div>
            <p className="sheet__meta" data-f="provider">
              {s?.provider}
            </p>
            <h2 className="sheet__title" id="service-modal-title" data-f="name">
              {s?.name}
            </h2>
            <p className="sheet__sub" data-f="sub" hidden={!s?.sub} style={hide(!!s?.sub)}>
              {s?.sub}
            </p>
          </div>
        </div>
        <p className="sheet__text sheet__text--lead" data-f="line">
          {s?.line}
        </p>
        <dl className="facts">
          <div>
            <dt>Delivered by</dt>
            <dd data-f="provider-dd">{s?.provider}</dd>
          </div>
          <div data-f="price-row" hidden={s ? !s.price : false} style={hide(s ? !!s.price : true)}>
            <dt>Price</dt>
            <dd data-f="price">{s?.price}</dd>
          </div>
        </dl>
        <p
          className="sheet__confirm"
          data-f="confirm"
          hidden={s ? !s.placeholder : false}
          style={hide(s ? !!s.placeholder : true)}
        >
          <span className="confirm">PLACEHOLDER: CONFIRM description, what&rsquo;s included and price</span>
        </p>
        <Link className="btn btn--primary sheet__btn" data-f="cta" href={s?.href || '/contact/'} data-close="">
          {s?.hrefLabel || 'Book a free consultation'}
        </Link>
      </div>
    </dialog>
  );
}
