/* Mobile phone protection page content (client: mobile_phone_page.docx, Dec 2026), shared by v1 and v2. Same layout as Who we are:
   the stage with Mrs Smith's stolen details falling down it, the client's headline beneath, then the intro.
   Below that: the threat and the capabilities from the CPG/Cynet Mobile Threat Protection datasheet, in plain
   English, with the brochure's phones and phone icons in the copy. */

import Image from 'next/image';
import Link from 'next/link';
import { FeatureIcon, PhoneInline, type IconName } from '@/components/features/FeatureIcons';
import HackedDialogs from './HackedDialogs';
import HackedDrift from './HackedDrift';
import HackedPhones from './HackedPhones';
import DialogBackdrop from '@/components/site/DialogBackdrop';
import SiteShell from '@/components/site/SiteShell';
import { PhoneIcon } from '@/components/site/icons';
import '@/styles/features.css';

const TALK_HREF = '/contact/?service=mobile-protection';

/* The two sections below the intro, from the CPG/Cynet Mobile Threat Protection datasheet (Dec 2026),
   put into plain English. Figures and sources as the datasheet gives them. */
const STATS = [
  { figure: '85%', text: 'of organisations saw more attacks on mobile phones in 2025', source: 'Verizon Mobile Security Index' },
  {
    figure: '13%',
    text: 'of work phones and tablets run into scam messages or harmful content every three months',
    source: 'Lookout, Q3 2025',
  },
  // shortcut: converted from the datasheet's $6.99M at about £0.75 to the $ (Dec 2026); recheck if the rate moves a lot
  {
    figure: '£5.2M',
    text: 'was the average cost of a security breach through a mobile app in 2025',
    source: 'Guardsquare / ESG (£5.2M, converted)',
  },
];

/* the datasheet's capabilities: its term on the label, what it means for you underneath */
const CAPABILITIES: { icon: IconName; speak: string; title: string; text: string }[] = [
  {
    icon: 'phoneShield',
    speak: 'Device, network and phishing protection',
    title: 'Stops attacks from every direction',
    text: 'Spots and stops threats aimed at the phone itself, at the Wi-Fi or mobile network it’s on, and in scam messages.',
  },
  {
    icon: 'phoneApps',
    speak: 'Application risk detection and mitigation',
    title: 'Blocks dodgy apps',
    text: 'Finds malicious or risky apps and blocks them before they can do any harm.',
  },
  {
    icon: 'phoneFix',
    speak: 'On-device remediation',
    title: 'Fixes problems by itself',
    text: 'Removes threats automatically and puts safe settings back, without getting in your way.',
  },
  {
    icon: 'phoneOffline',
    speak: 'Zero-day protection, online or offline',
    title: 'Protected even without signal',
    text: 'Guards against known threats and brand-new ones, whether the phone is online or not.',
  },
  {
    icon: 'phoneSearch',
    speak: 'Mobile forensics',
    title: 'Shows exactly what happened',
    text: 'If a phone is attacked, we can see where the attack came from and what it affected on the device.',
  },
  {
    icon: 'phoneRules',
    speak: 'Policy management',
    title: 'The same rules on every phone',
    text: 'Set how every phone handles privacy, scam links and threats, so everyone gets the same protection.',
  },
  {
    icon: 'phoneLink',
    speak: 'MDM and EMM integration',
    title: 'Works with the tools you have',
    text: 'Fits in with the leading tools businesses use to manage company phones, all controlled from one place.',
  },
  {
    icon: 'phoneDownload',
    speak: 'Hands-free deployment',
    title: 'Quick and easy to set up',
    text: 'Download the app and it enrols itself. Fast, with no fuss for your team.',
  },
];

export default function MobilePage() {
  return (
    <SiteShell
      pageClass="page-mobile"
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
          intro={
            <div className="wrap hero-intro">
              {/* an Android phone and an iPhone with everyday apps (client, 21 Dec 2026) */}
              <div className="hero-intro__phones" data-reveal="">
                <HackedPhones />
              </div>
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                {/* the client's words (21 Dec 2026), as written */}
                <p>
                  <strong>Mrs Smith, we know you are a businessperson,</strong> but you thought your mobile phone was
                  less important to protect than your company’s digital assets. You were wrong. Hackers know that often
                  the mobile phones, whether Android, iOS or ChromeOS, are the easiest way into you. And your company.
                </p>
                <p>
                  If you want a proper technical overview, we can{' '}
                  <Link href={TALK_HREF}>send you a datasheet</Link>, or you can simply call us from your
                  “unprotected” mobile device. If you don’t, however, believe us, all we can wish you is good night.
                </p>
                <div className="prose__actions">
                  <a className="btn btn--marker" href="tel:+442035976601">
                    <PhoneIcon />
                    Call us now
                  </a>
                </div>
              </div>
            </div>
          }
        />

        {/* the threat, with the brochure's phones (datasheet: "The Mobile Threat is Real and Growing") */}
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
                  The mobile threat is real, and growing
                </h2>
                <p className="section__lead">
                  <PhoneInline /> Phones aren’t a side issue any more: they’re now the main way attackers get into a
                  business. Your team reaches company data, passwords and cloud apps from iPhones, Android phones and
                  Chromebooks, day and night, and every unprotected phone is a breach waiting to happen.
                </p>
              </div>
              <ul className="mstats" data-stagger="100">
                {STATS.map((st) => (
                  <li className="mstat" key={st.figure}>
                    <span className="mstat__figure">{st.figure}</span>
                    <span className="mstat__text">{st.text}</span>
                    <span className="mstat__source">Source: {st.source}</span>
                  </li>
                ))}
              </ul>
              <p className="mthreat__more" data-reveal="">
                Yet many businesses still treat phones as second-class. Phone management tools set the rules, but they
                aren’t security, and attackers know it. In the third quarter of 2025 alone, more than 1.2 million scam
                websites aimed at businesses were found, and iPhones were exposed at a rate of over 16% every quarter.
                The gap between how much we use our phones and how well they’re protected is where breaches begin.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--tint" aria-labelledby="mp-b">
          <div className="wrap">
            <div className="section__head section__head--wide" data-reveal="">
              <h2 className="h2" id="mp-b">
                Mobile security without gaps
              </h2>
              <p className="section__lead">
                CPG/Cynet Mobile Threat Protection guards Android phones, iPhones and Chromebooks against known and
                brand-new threats, online or offline. It keeps watch on each phone, right on the device, across every way
                in: <PhoneInline /> the phone itself, the network, scam messages and apps. Here’s the cyber-speak, and
                what it means for you.
              </p>
            </div>
            <ul className="fcards fcards--4" data-stagger="80">
              {CAPABILITIES.map((c) => (
                <li className="fcard" key={c.speak}>
                  <FeatureIcon name={c.icon} />
                  <span className="fcard__speak">{c.speak}</span>
                  <h3 className="fcard__title">{c.title}</h3>
                  <p>{c.text}</p>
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
