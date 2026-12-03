import Link from 'next/link';
import MemberDialogs from '@/components/about/MemberDialogs';
import TeamDrift from '@/components/about/TeamDrift';
import CtaBand from '@/components/site/CtaBand';
import DialogBackdrop from '@/components/site/DialogBackdrop';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/who-we-are.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('who-we-are');

/* Who we are: the team as drifting chips (moved here from About us) with the intro copy beneath. */
export default function WhoWeArePage() {
  return (
    <SiteShell
      pageClass="page-about page-team"
      active="team"
      jsonLd={JSONLD}
      after={
        <>
          <MemberDialogs />
          <DialogBackdrop />
        </>
      }
    >
      <main id="main">
        {/* Hero: team chips, the heading and the intro, all one section (like Home and What we sell) */}
        <TeamDrift
          intro={
            <div className="wrap hero-intro">
              {/* HeroIntro: PLACEHOLDER copy (Lorem) until the client sends the Who we are text */}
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
                  Pellentesque malesuada nulla a mi.
                </p>
                <div className="prose__actions">
                  <Link className="btn btn--marker" href="/contact/">
                    Ask us a Question
                  </Link>
                </div>
              </div>
            </div>
          }
        />

        <section className="section" aria-labelledby="team-heading">
          <div className="wrap">
            <div className="section__head" data-reveal="">
              <h2 className="h2" id="team-heading">
                The whole team
              </h2>
              <p className="section__lead">
                Choose anyone to see what they do and what to ask them about.{' '}
                <span className="confirm">SAMPLE: CONFIRM team photos and bios</span>
              </p>
            </div>
            {/* team cards off for now (client request, Dec 2026): put <TeamGrid /> back here
                (import TeamGrid from '@/components/about/TeamGrid') to show them again */}
          </div>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  );
}
