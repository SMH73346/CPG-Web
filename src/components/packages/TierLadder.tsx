import Link from 'next/link';
import { ViewTransition } from 'react';
import { PACKAGES, TIERS, type Tier } from '@/data/packages';
import Meter from './Meter';

/* The client's original Home copy for each package, word for word. */
const HOME_COPY: Record<Tier, { title: string; price: string; text: string; included?: string }> = {
  bronze: {
    title: 'Bronze is a ready-made package for start-up businesses.',
    price: '£29.99 per user, per month, excluding VAT',
    included: 'What’s included are 6 out of 18 possible products',
    text: 'This package is perfect for a new business. It will protect your data, your mobile phones, and it should be petty cash to the business.',
  },
  silver: {
    title: 'Silver is a ready-made package for smaller businesses',
    price: '£45.99 per user, per month, excluding VAT',
    included: 'What’s included are 13 out of 18 possible products',
    text: 'This package offers the best balance of protection and affordability for a company with fewer than 50 employees. You get all your data backed up if an attack occurs, ongoing threat monitoring to protect your systems, and identity protection.',
  },
  gold: {
    title: 'Gold is a ready-made package for enterprise businesses',
    price: '£59.99 per user, per month, excluding VAT',
    included: 'All 18 possible products are included',
    text: 'The business classification for an enterprise business is “more than 250 employees”, but we think that’s a little high. Your company almost certainly has an IT Director and therefore Cyber speak is the preferred language here.  Of course, your business will probably fall somewhere between these packages, and we’ll provide a bespoke quotation where necessary.',
  },
};

/** Home: the three packages as steps on a ladder; each step adds protection. */
export default function TierLadder() {
  return (
    <ol className="ladder" data-stagger="150">
      {TIERS.map((t) => {
        const p = PACKAGES[t];
        const copy = HOME_COPY[t];
        return (
          <li key={t} className={`tier tier--${t}`} data-tilt="" data-spotlight="">
            {/* grows into the package page's heading on the way there */}
            <ViewTransition name={`tier-${t}`} share="morph" default="none">
              <p className="tier__name">{p.name}</p>
            </ViewTransition>
            <h3 className="tier__title">{copy.title}</h3>
            <p className="tier__price">{copy.price}</p>
            <div className="tier__meter">
              <Meter on={p.included} />
              <span className="tier__count">{copy.included ?? `What’s included ${p.count}`}</span>
            </div>
            <p className="tier__text">{copy.text}</p>
            <Link className="btn btn--outline tier__btn" href={`/packages/${t}/`}>
              Click here for more details
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
