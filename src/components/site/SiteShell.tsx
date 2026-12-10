/* Every page: skip link, helpline bar, navbar, page content, footer, back-to-top
   and the two pop-ups. The wrapper carries the page class (page-home, page-about,
   ...) that the stylesheet uses for page-specific tweaks, header and footer included. */

import { ViewTransition } from 'react';
import type { ChipData, ChipLabels } from '@/data/types';
import ChipModal from '../jargon/ChipModal';
import { JargonProvider } from '../jargon/JargonContext';
import BackToTop from './BackToTop';
import Footer from './Footer';
import HackModal from './HackModal';
import HelplineBar from './HelplineBar';
import JsonLd from './JsonLd';
import MotionRoot from './MotionRoot';
import Navbar, { type NavKey } from './Navbar';
import SiteIntro from './SiteIntro';

export default function SiteShell({
  pageClass,
  active,
  jsonLd = [],
  chips,
  chipLabels,
  children,
  after,
  hackPopup = false,
  intro = false,
}: {
  pageClass: string;
  active?: NavKey;
  jsonLd?: object[];
  /** data for the "reveal the jargon" pop-up on this page */
  chips?: ChipData;
  chipLabels?: ChipLabels;
  children: React.ReactNode;
  /** page-level pop-ups rendered after the footer (native <dialog>s) */
  after?: React.ReactNode;
  /** the "Been hacked?" pop-up: Home page only (client request, Dec 2026) */
  hackPopup?: boolean;
  /** the cinematic video intro: Home page only */
  intro?: boolean;
}) {
  return (
    <JargonProvider data={chips} labels={chipLabels}>
      <JsonLd blocks={jsonLd} />
      {intro && <SiteIntro />}
      <div className={pageClass} data-site="">
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <HelplineBar />
        <Navbar active={active} />
        {/* page change: the old page fades out, the new one comes into focus (header stays put) */}
        <ViewTransition enter="page-in" exit="page-out" default="none">
          <div className="page">{children}</div>
        </ViewTransition>
        <Footer />
        <BackToTop />
        {hackPopup && <HackModal />}
        <ChipModal />
        {after}
        <MotionRoot />
      </div>
    </JargonProvider>
  );
}
