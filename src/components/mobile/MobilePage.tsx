/* Mobile phone protection page content (client: mobile_phone_page.docx, Dec 2026), shared by v1 and v2. Same layout as Who we are:
   the stage with Mrs Smith's stolen details falling down it, the client's headline beneath, then the intro.
   Below that: Lorem Ipsum (the client will write the copy), the phone images from the CPG/Cynet brochure
   and phone icons in the copy. "Talk to us now" is the button throughout. */

import Image from 'next/image';
import Link from 'next/link';
import { FeatureIcon, PhoneInline, type IconName } from '@/components/features/FeatureIcons';
import HackedDialogs from './HackedDialogs';
import HackedDrift from './HackedDrift';
import DialogBackdrop from '@/components/site/DialogBackdrop';
import SiteShell from '@/components/site/SiteShell';
import '@/styles/features.css';

const TALK_HREF = '/contact/?service=mobile-protection';

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const LOREM_2 =
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
const LOREM_3 = 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

const POINTS: { icon: IconName; title: string }[] = [
  { icon: 'phoneShield', title: 'Lorem ipsum dolor' },
  { icon: 'phoneWifi', title: 'Sit amet consectetur' },
  { icon: 'phoneHook', title: 'Adipiscing elit sed' },
  { icon: 'phoneApps', title: 'Eiusmod tempor' },
];

const CARDS: { icon: IconName; title: string }[] = [
  { icon: 'phoneDownload', title: 'Lorem ipsum' },
  { icon: 'phoneFix', title: 'Dolor sit amet' },
  { icon: 'phoneSearch', title: 'Consectetur elit' },
];

/** effect: v2 adds this page's own "being hacked" animation (glitching headline, interception scan) */
export default function MobilePage({ effect = false }: { effect?: boolean }) {
  return (
    <SiteShell
      pageClass={`page-mobile${effect ? ' page-mobile--v2' : ''}`}
      active="mobile"
      after={
        <>
          <HackedDialogs />
          <DialogBackdrop />
        </>
      }
    >
      <main id="main">
        {/* Hero: Mrs Smith's details, the headline and the intro, all one section (like Who we are) */}
        <HackedDrift
          effect={effect}
          intro={
            <div className="wrap hero-intro">
              <div className="hero-intro__body" data-reveal="">
                <p>
                  <strong>Lorem ipsum dolor sit amet!</strong> {LOREM} {LOREM_2}
                </p>
                <p>
                  <PhoneInline /> {LOREM_3} <PhoneInline /> Excepteur sint occaecat cupidatat non proident, sunt in
                  culpa qui officia deserunt mollit anim id est laborum.
                </p>
              </div>
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                <p>
                  <strong>Sed ut perspiciatis unde omnis!</strong> Iste natus error sit voluptatem accusantium
                  doloremque laudantium, totam rem aperiam. <PhoneInline /> Eaque ipsa quae ab illo inventore veritatis
                  et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
                <p>{LOREM}</p>
                <div className="prose__actions">
                  <Link className="btn btn--marker" href={TALK_HREF}>
                    Talk to us now
                  </Link>
                </div>
              </div>
            </div>
          }
        />

        {/* the brochure's phones beside placeholder copy */}
        <section className="section" aria-labelledby="mp-a">
          <div className="wrap fsplit">
            <div className="fsplit__media" data-reveal="">
              <Image
                src="/images/mobile-threat-protection-app.webp"
                alt="Two phones showing the CPG/Cynet security dashboard, with alerts, risks and protected devices"
                width={900}
                height={864}
                sizes="(min-width: 900px) 44vw, 90vw"
              />
            </div>
            <div>
              <div className="section__head" data-reveal="">
                <h2 className="h2" id="mp-a">
                  Lorem ipsum dolor sit amet
                </h2>
                <p className="section__lead">
                  <PhoneInline /> {LOREM}
                </p>
              </div>
              <ul className="flist" data-stagger="80">
                {POINTS.map((p) => (
                  <li className="flist__item" key={p.title}>
                    <FeatureIcon name={p.icon} />
                    <div>
                      <h3 className="flist__title">{p.title}</h3>
                      <p>{LOREM_2}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--tint" aria-labelledby="mp-b">
          <div className="wrap">
            <div className="section__head section__head--wide" data-reveal="">
              <h2 className="h2" id="mp-b">
                Consectetur adipiscing elit
              </h2>
              <p className="section__lead">
                {LOREM_2} <PhoneInline /> {LOREM_3}
              </p>
            </div>
            <ul className="fcards fcards--3" data-stagger="100">
              {CARDS.map((c) => (
                <li className="fcard" key={c.title}>
                  <FeatureIcon name={c.icon} />
                  <h3 className="fcard__title">{c.title}</h3>
                  <p>
                    {LOREM} <PhoneInline /> {LOREM_3}
                  </p>
                </li>
              ))}
            </ul>
            <div className="fcta" data-reveal="">
              <Link className="btn btn--marker" href={TALK_HREF}>
                Talk to us now
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
