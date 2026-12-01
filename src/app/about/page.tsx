import Link from 'next/link';
import MemberDialogs from '@/components/about/MemberDialogs';
import TeamDrift from '@/components/about/TeamDrift';
import TeamGrid from '@/components/about/TeamGrid';
import CtaBand from '@/components/site/CtaBand';
import DialogBackdrop from '@/components/site/DialogBackdrop';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/about.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('about');

const GROUP = [
  {
    name: 'Cyber Protection Group',
    role: 'The translator',
    text: 'Your first point of contact. We explain the risks in plain English, look at your business and recommend a package of protection.',
    href: '/contact/',
    link: 'Talk to us',
  },
  {
    name: 'Bell ICT',
    role: 'IT solutions and support',
    text: 'IT support, cloud, backup and hosting: the day-to-day technology that keeps your business running.',
    href: 'https://bellict.com',
    link: 'Visit bellict.com',
  },
  {
    name: 'Ghost Digital & Data',
    role: 'Software, risk and training',
    text: 'Custom software, risk management and Elephant, the staff security training and support platform.',
    href: 'https://ghost-digital.com',
    link: 'Visit ghost-digital.com',
  },
];

const PARTNERS = [
  { name: 'Cynet', text: 'An AI security platform with 24/7 monitoring.' },
  { name: 'Elovade UK&I', text: 'A cyber security distributor, formerly Brigantia.' },
  { name: 'Microsoft', text: 'The software and cloud services most businesses already run on.' },
  { name: 'Pax8', text: 'A cloud marketplace for business software and services.' },
];

export default function AboutPage() {
  return (
    <SiteShell
      pageClass="page-about"
      active="about"
      jsonLd={JSONLD}
      after={
        <>
          <MemberDialogs />
          <DialogBackdrop />
        </>
      }
    >
      <main id="main">
        {/* Hero: team chips, the heading and the intro, all one section (like Home) */}
        <TeamDrift
          intro={
            <div className="wrap hero-intro">
              <div className="hero-intro__lead" data-reveal="">
                <h2 className="hero-intro__big">We speak cyber, so you don&rsquo;t have to.</h2>
              </div>
              {/* HeroIntro: PLACEHOLDER copy (Lorem), as on the original page */}
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                  ex ea commodo consequat.laboris nisi ut aliquip ex ea commodo consequat laboris nisi ut aliquip
                  consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                  laborum. laboris nisi ut aliquip ex ea commodo consequat laboris nisi ut aliquip ex ea commodo
                  consequat.
                </p>
                <p>
                  Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo
                  pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh
                  euismod gravida.laboris nisi ut aliquip ex ea commodo consequat laboris nisi ut aliquip ex ea commodo
                  consequat.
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

        <section className="section section--tint" aria-labelledby="group-heading">
          <div className="wrap">
            <div className="section__head" data-reveal="">
              <h2 className="h2" id="group-heading">
                The group
              </h2>
              <p className="section__lead">Three companies, one conversation. You only ever need to talk to us.</p>
            </div>
            <ul className="group" data-stagger="130">
              {GROUP.map((g, i) => (
                <li key={g.name} className={`group__item${i === 0 ? ' group__item--lead' : ''}`} data-spotlight="">
                  <p className="group__role">{g.role}</p>
                  <h3 className="group__name">{g.name}</h3>
                  <p>{g.text}</p>
                  {g.href.startsWith('http') ? (
                    <a className="text-link" href={g.href} target="_blank" rel="noopener">
                      {g.link} <span className="visually-hidden">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link className="text-link" href={g.href}>
                      {g.link}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="h3 partners__title" data-reveal="">Our technology partners</h3>
            <dl className="partners" data-stagger="110">
              {PARTNERS.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" aria-labelledby="team-heading">
          <div className="wrap">
            <div className="section__head" data-reveal="">
              <h2 className="h2" id="team-heading">
                The whole team
              </h2>
              <p className="section__lead">
                Choose anyone to see what they do and what to ask them about.{' '}
                <span className="confirm">SAMPLE: CONFIRM team names, roles and photos</span>
              </p>
            </div>
            <TeamGrid />
          </div>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  );
}
