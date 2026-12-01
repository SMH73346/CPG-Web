import Link from 'next/link';
import { ViewTransition } from 'react';
import { FEATURES } from '@/data/features';
import type { PackageInfo } from '@/data/packages';
import TermButton from '../jargon/TermButton';
import CtaBand from '../site/CtaBand';
import { CheckIcon } from '../site/icons';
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

              {/* PackageDetails: PLACEHOLDER copy (Lorem), as on the original page */}
              <div className="pkg-hero__details" data-reveal="" style={{ '--d': '160ms' } as React.CSSProperties}>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                  ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                  laborum.
                </p>
                <p>
                  Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo
                  pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh
                  euismod gravida.
                </p>
                <p>
                  Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper,
                  ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum
                  consequat mi.
                </p>
                <p>
                  Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque.
                  Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget
                  erat.
                </p>
                <Link className="text-link" href="/what-we-sell/">
                  See everything we sell
                </Link>
              </div>
            </div>

            <aside className="price-card" aria-label={`${pkg.name} package`} data-reveal="" data-spotlight="">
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
                  Click any item to reveal the jargon.{' '}
                  <span className="confirm">CONFIRM: explanations drafted by us</span>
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
            </aside>
          </div>
        </section>

        <CtaBand service={pkg.tier} />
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
