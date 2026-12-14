import Link from 'next/link';
import { ViewTransition } from 'react';
import { FEATURES } from '@/data/features';
import type { PackageInfo } from '@/data/packages';
import TermButton from '../jargon/TermButton';
import { CheckIcon, PhoneIcon } from '../site/icons';
import Meter from './Meter';

/** Package page: details on the left; price and what's included (reveal the jargon) in the card. */
export default function PackageDetail({ pkg }: { pkg: PackageInfo }) {
  const contact = `/contact/?service=${pkg.tier}`;
  // everything this package includes, as one list, without naming the other packages
  const included = [...pkg.groups].reverse().flatMap((g) => g.features);

  return (
    <>
      <main id="main" className={`pkg pkg--${pkg.tier}`}>
        <section className="pkg-hero" aria-labelledby="pkg-title">
          <div className="wrap pkg-hero__grid">
            <div className="pkg-hero__intro">
              <nav className="crumbs" aria-label="Breadcrumb" data-reveal="">
                <Link href="/">Home</Link>
                <Link href="/#packages">Packages</Link>
                <span aria-current="page">{pkg.name}</span>
              </nav>
              <ViewTransition name={`tier-${pkg.tier}`} share="morph" default="none">
                <h1 className="pkg-hero__title" id="pkg-title">
                  {pkg.name} Package
                </h1>
              </ViewTransition>

              <p className="pkg-hero__tagline" data-reveal="" style={{ '--d': '80ms' } as React.CSSProperties}>
                {pkg.copy.tagline}
              </p>

              {/* PackageDetails: the client's description, word for word */}
              <div className="pkg-hero__details" data-reveal="" style={{ '--d': '160ms' } as React.CSSProperties}>
                <p className="pkg-hero__question">{pkg.copy.question}</p>
                {pkg.copy.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <p className="pkg-hero__meaning">
                  <strong>What this means for your business:</strong> {pkg.copy.meaning}
                </p>
                <p>So, please talk to us now. We can&rsquo;t say it in any plainer English than that.</p>
                <Link className="text-link" href="/what-we-sell/">
                  See everything we sell
                </Link>
              </div>
            </div>

            <aside className="price-card" aria-label={`${pkg.name} package`} data-reveal="" data-tilt="" data-spotlight="">
              <p className="price-card__for">{pkg.bestFor}</p>
              <p className="price-card__amount">{pkg.price}</p>
              <p className="price-card__unit">per user, per month, excluding VAT</p>

              {/* PackageIncluded (inside the price card) */}
              <div className="price-card__incl">
                <h2 className="price-card__title" id="included-heading">
                  What&rsquo;s included <span>{pkg.count}</span>
                </h2>
                <Meter on={pkg.included} />
                <p className="price-card__hint">
                  Click any item to reveal the jargon.
                </p>
                <ul className="price-card__list" aria-labelledby="included-heading">
                  {included.map((key) => (
                    <li key={key}>
                      <CheckIcon />
                      <TermButton term={key}>{FEATURES[key].title}</TermButton>
                    </li>
                  ))}
                </ul>
              </div>

              <Link className="btn btn--primary btn--block" href={contact}>
                Get a free consultation
              </Link>
              <a className="btn btn--ghost-light btn--block price-card__call" href="tel:+442035976601">
                <PhoneIcon />
                Call 020 3597 6601
              </a>
            </aside>
          </div>
        </section>

      </main>

      {/* MobilePriceBar (phones only) */}
      <div className="pkg-bar" aria-hidden="true">
        <span className="pkg-bar__price">
          <strong>{pkg.price}</strong> per user / month
        </span>
        <Link className="btn btn--primary btn--sm" href={contact} tabIndex={-1}>
          Free consultation
        </Link>
      </div>
    </>
  );
}
