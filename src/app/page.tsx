import Link from 'next/link';
import JargonHero from '@/components/jargon/JargonHero';
import WebsiteCheck from '@/components/learn/WebsiteCheck';
import TierLadder from '@/components/packages/TierLadder';
import EnlargeImage from '@/components/site/EnlargeImage';
import LogoStrip, { type Logo } from '@/components/site/LogoStrip';
import SiteShell from '@/components/site/SiteShell';
import { DICTIONARY, DICTIONARY_LABELS } from '@/data/dictionary';
import JSONLD from '@/data/jsonld/home.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('home');

const LOGOS: Logo[] = [
  { src: 'r10-Consulting.png', alt: 'r10 Consulting', w: 577, h: 433 },
  { src: 'microsoft-small-business-specialist.png', alt: 'Microsoft Small Business Specialist', w: 552, h: 265 },
  { src: 'pax8.png', alt: 'Pax8', w: 150, h: 98 },
  { src: 'ico.png', alt: 'ICO', w: 150, h: 71 },
  { src: 'HighResolution_LCoC.png', alt: 'London Chamber of Commerce', w: 1200, h: 557 },
  { src: 'EdencareLogo.png', alt: 'Edencare', w: 1200, h: 928 },
  { src: 'tchamberstimber.co_.uk.png', alt: 'tChambers', w: 273, h: 153 },
  { src: 'trustlocker.png', alt: 'TrustLocker', w: 500, h: 70 },
];

export default function HomePage() {
  return (
    <SiteShell pageClass="page-home" active="home" intro jsonLd={JSONLD} chips={DICTIONARY} chipLabels={DICTIONARY_LABELS}>
      <main id="main">
        {/* Hero: chips, the heading, and the intro copy, all one section (as on the original page) */}
        <JargonHero
          intro={
            <div className="wrap hero-intro">
              <div className="hero-intro__lead" data-reveal="">
                <p className="hero-intro__big">
                  Good game? - The threat of a cyberattack is not a game! It&rsquo;s deadly serious.
                </p>
                <p className="hero-intro__problem">
                  <span className="not-phone">
                    The problem is that most businesses do not understand the cyber-babble.
                  </span>
                  <span className="only-phone">
                    The problem is that most businesses do not understand cyber-babble, so they don&rsquo;t know what
                    they are buying.
                  </span>
                </p>
                <ul className="questions not-phone" data-stagger="110">
                  <li>What&rsquo;s device protection?</li>
                  <li>Why do I need to back up my emails?</li>
                  <li>What&rsquo;s a network threat?</li>
                  <li>And what&rsquo;s in the dark web, and why does it need monitoring?</li>
                </ul>
              </div>
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                <p>
                  <span className="not-phone">
                    All these questions and more can be answered in a simple conversation with us, the Cyber Protection
                    Group. We&rsquo;ll
                  </span>
                  <span className="only-phone">The Cyber Protection Group will</span> look at your business, its size,
                  its operations and recommend a package of measures that will offer a shield against hackers.{' '}
                  <a className="text-link" href="#packages">
                    (See the bronze, silver and gold packages below)
                  </a>
                </p>
                <p>
                  You could, of course, bury your head in the sand and pretend it won&apos;t happen to you. But the
                  truth is, Artificial Intelligence doesn&rsquo;t care, and neither do the hackers who use it. Just as
                  you lock your doors at home to stop intruders, you must guard your internal network at work to stop
                  cyber attackers. So, please talk to us now. We can&rsquo;t say it in any plainer English than that.
                </p>
              </div>
            </div>
          }
        />

        {/* Learn */}
        <section className="section" id="learn" aria-labelledby="learn-heading">
          <div className="wrap">
            <div className="section__head section__head--wide" data-reveal="">
              <h2 className="h2" id="learn-heading">
                We learn something about you. Then you can learn something from us.
              </h2>
              <p className="section__lead not-phone">
                There is something very important for you on the left. And something very instructive for you on the right.
              </p>
            </div>
            <div className="learn" data-stagger="140">
              <article className="learn__card learn__card--dark" data-tilt="" data-spotlight="">
                <h3 className="h3">
                  Give us your website address, and we&rsquo;ll tell you how secure you are. Just £99.
                </h3>
                <p>
                  From your URL, we&rsquo;ll check your website and email addresses and see how secure they really are.
                  Click on the image to see it clearly.
                </p>
                <EnlargeImage
                  className="learn__sample"
                  src="/images/sample-security-report-hd.webp"
                  alt="Sample report for example.com: moderate risk, with an overall score of 56"
                  w={1060}
                  h={498}
                  label="Sample report"
                />
                <WebsiteCheck />
              </article>

              <article className="learn__card learn__card--light" data-tilt="" data-spotlight="">
                <h3 className="h3">Check out our Cyber training course. It costs you £70 to get accredited.</h3>
                <p>
                  We cannot offer this course for free, but you can access it for a subsidised one-off fee of £70. The
                  course material has multiple-choice questions, and if you pass, we will send you a certificate which
                  you can print. If not, simply take the test again or call us for help.
                </p>
                <EnlargeImage
                  className="learn__sample learn__sample--course"
                  src="/images/training/cyber-course.webp"
                  alt="A page from the course, titled Cyber Security, with icons for protection, detection and response"
                  w={1040}
                  h={800}
                  label="Cyber course"
                />
                <Link className="btn btn--marker" href="/cyber-training/">
                  Read More
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="section section--tint" id="packages" aria-labelledby="packages-heading">
          <div className="wrap">
            <div className="section__head" data-reveal="">
              <h2 className="h2" id="packages-heading">
                Our ready-made packages
              </h2>
            </div>
            <TierLadder />
          </div>
        </section>

        {/* Trusted by: white logos on a navy band */}
        <LogoStrip logos={LOGOS} />

      </main>
    </SiteShell>
  );
}
