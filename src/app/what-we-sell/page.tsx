import ServiceDirectory from '@/components/sell/ServiceDirectory';
import { ServiceProvider } from '@/components/sell/ServiceContext';
import ServiceDrift from '@/components/sell/ServiceDrift';
import ServiceModal from '@/components/sell/ServiceModal';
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
            {/* every product now uses the simple pop-up (client, Dec 2026); ProductDialogs is no longer shown */}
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
                {/* HeroIntro: client copy (Dec 2026). Left: the bold intro + what we can be; right: why us */}
                <div className="hero-intro__lead" data-reveal="">
                  <p className="hero-intro__problem hero-intro__problem--first">
                    You know we are the Cyber Protection Group, and it’s no accident that we call ourselves a
                    Group. <strong>We are many things under one roof.</strong>
                  </p>
                  <p className="hero-intro__problem hero-intro__problem--white">
                    We can be your outsourced IT department. We can get you Cyber Essentials certified. We can be your
                    software development house. We can design, host and write website content, or we can take your
                    current infrastructure and protect it cyber-wise.
                  </p>
                </div>
                <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                  <p>
                    Choosing us means we build everything with your cyber assets in mind. For example, if we design
                    and build a website, we won’t use content management systems that are easier to hack than others.
                  </p>
                  <p>
                    If we are custom-building software, we use a combination of our coding skills and Artificial
                    intelligence packages to ensure the resulting product adheres to the latest security standards.
                  </p>
                  <p>
                    So, whatever we build, you know everything is secure, and that’s our promise to you.{' '}
                    <strong>From us.</strong>
                  </p>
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
                  <span className="not-phone">
                    Protection packages, certification, secure builds and staff training, explained in plain English.
                  </span>
                  <span className="only-phone">
                    Cyber protection packages, certifications, secure software builds and hosting, all explained in
                    Plain English.
                  </span>
                </p>
              </div>
              <ServiceDirectory />
            </div>
          </section>

          {/* Closing "So, please talk to us now." card removed (client, Dec 2026). To bring it back: <CtaBand /> from '@/components/site/CtaBand'. */}
        </main>
      </SiteShell>
    </ServiceProvider>
  );
}
