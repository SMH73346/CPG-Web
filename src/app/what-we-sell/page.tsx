import Link from 'next/link';
import ProductDialogs from '@/components/sell/ProductDialogs';
import ServiceDirectory from '@/components/sell/ServiceDirectory';
import { ServiceProvider } from '@/components/sell/ServiceContext';
import ServiceDrift from '@/components/sell/ServiceDrift';
import ServiceModal from '@/components/sell/ServiceModal';
import CtaBand from '@/components/site/CtaBand';
import DialogBackdrop from '@/components/site/DialogBackdrop';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/sell.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('sell');

export default function WhatWeSellPage() {
  return (
    <ServiceProvider>
      <SiteShell
        pageClass="page-sell"
        active="sell"
        jsonLd={JSONLD}
        after={
          <>
            <ProductDialogs />
            <ServiceModal />
            <DialogBackdrop />
          </>
        }
      >
        <main id="main">
          {/* Hero: service chips, the heading and the intro, all one section (like Home) */}
          <ServiceDrift
            intro={
              <div className="wrap hero-intro">
                {/* HeroIntro: PLACEHOLDER copy (Lorem), as on the original page */}
                <div className="hero-intro__lead" data-reveal="">
                  <p className="hero-intro__problem hero-intro__problem--first">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore
                  et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.{' '}
                  <strong>
                    Duis aute irure dolor? Excepteur sint occaecat cupidatat? Sunt in culpa qui officia deserunt
                    mollit anim?
                  </strong>
                  </p>
                </div>
                <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                  <p>
                    Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo
                    pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu
                    nibh euismod gravida. (Duis ac tellus et risus vulputate vehicula.)
                  </p>
                  <p>
                    Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod
                    turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum.
                    Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis,
                    neque.
                  </p>
                  <div className="prose__actions">
                    <Link className="btn btn--marker" href="/contact/">
                      Get a free consultation
                    </Link>
                  </div>
                </div>
              </div>
            }
          />

          <section className="section" id="directory" aria-labelledby="directory-heading">
            <div className="wrap">
              <div className="section__head section__head--wide" data-reveal="">
                <h2 className="h2" id="directory-heading">
                  What we sell
                </h2>
                <p className="section__lead">
                  Protection packages, certification, secure builds and staff training, explained in plain English.
                </p>
              </div>
              <ServiceDirectory />
            </div>
          </section>

          <CtaBand />
        </main>
      </SiteShell>
    </ServiceProvider>
  );
}
