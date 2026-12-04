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
              {/* HeroIntro: client copy (Who_we_are.docx, Dec 2026), two paragraphs per column */}
              <div className="hero-intro__body" data-reveal="">
                <p>
                  <strong>Bios are boring!</strong> But in this case, we thought we should introduce ourselves, not to
                  tell you the position we hold but to demonstrate the breadth of our business. On the{' '}
                  <Link className="text-link" href="/what-we-sell/">
                    “What we sell”
                  </Link>{' '}
                  page, you can see we offer a wide range of products and services, from an outsourced IT Department
                  to a software house that specialises in AI and Data Science. How does that square up with Cyber
                  Protection?
                </p>
                <p>
                  <strong>Cyber Protection is from the ground up!</strong> If you ask us to protect your digital assets
                  (your software, your emails, your website, etc.) and they themselves are easily penetrable,
                  particularly as AI is being used by hackers, then our job is twice as hard because it is the strong
                  protecting the weak. If, however, you build your software, website, and email hosting for this new
                  age of hackers, it makes our job easier to protect your digital assets. It’s the strong protecting
                  the strong.
                </p>
              </div>
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                <p>
                  <strong>CPG has an office in Asia!</strong> If we worked exclusively in the UK, project costs would
                  exceed anything a small business could afford. Conversely, with an office in Asia, you can buy more
                  for a fixed budget than you could with a UK-based company. The best solution is to maintain a
                  physical presence here while outsourcing additional services overseas.
                </p>
                <p>
                  <a className="text-link" href="tel:+442081545600" aria-label="Emergency Hotline Number: call 0208 154 5600">
                    <strong>Emergency Hotline Number.</strong>
                  </a>{' '}
                  If you’ve been hacked, certain procedures can minimise the damage, depending on what happened to the
                  business. Our emergency hotline number may be answered in the UK or by our Asian office. Wherever it
                  is answered, we will give you a list of instructions on what to do immediately, then involve one of
                  our UK staff and do our best to get you out of trouble. Better you call us late than never.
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
