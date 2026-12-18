/* Line icons for the Mobile phone protection page.
   Most are a phone with something on its screen, so the page reads "phone" at a glance.
   24px grid, 1.8 stroke, currentColor. Decorative: always aria-hidden. */

import type { ReactNode } from 'react';

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** the phone outline every phone icon starts from */
const PHONE = (
  <>
    <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
    <path d="M10.5 5h3" />
  </>
);

export const ICONS = {
  /** phone with a shield: device protection */
  phoneShield: (
    <Svg>
      {PHONE}
      <path d="M12 8.2 9.4 9.3v2.3c0 1.8 1.1 3.2 2.6 3.9 1.5-.7 2.6-2.1 2.6-3.9V9.3Z" />
    </Svg>
  ),
  /** phone with Wi-Fi waves: network attacks */
  phoneWifi: (
    <Svg>
      {PHONE}
      <path d="M9 11.2a4.3 4.3 0 0 1 6 0M10.4 13a2.2 2.2 0 0 1 3.2 0" />
      <circle cx="12" cy="15" r="0.4" fill="currentColor" />
    </Svg>
  ),
  /** phone with a fish hook: phishing */
  phoneHook: (
    <Svg>
      {PHONE}
      <path d="M13 7.6v5.6a2 2 0 1 1-4 0v-.8l1.3 1" />
    </Svg>
  ),
  /** phone with an app grid and a warning: risky apps */
  phoneApps: (
    <Svg>
      {PHONE}
      <rect x="8.6" y="8" width="2.4" height="2.4" rx=".5" />
      <rect x="13" y="8" width="2.4" height="2.4" rx=".5" />
      <rect x="8.6" y="12.4" width="2.4" height="2.4" rx=".5" />
      <path d="M14.2 12.2v1.4M14.2 15.3v.1" />
    </Svg>
  ),
  /** phone with a magic wand / sparkle: automatic clean-up */
  phoneFix: (
    <Svg>
      {PHONE}
      <path d="m9 15 4.2-4.2M12.8 8.2l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
    </Svg>
  ),
  /** phone with a magnifier: forensics */
  phoneSearch: (
    <Svg>
      {PHONE}
      <circle cx="11.4" cy="11.4" r="2.4" />
      <path d="m13.2 13.2 1.6 1.6" />
    </Svg>
  ),
  /** phone with a list and ticks: policies */
  phoneRules: (
    <Svg>
      {PHONE}
      <path d="m8.8 9.3.7.7 1.2-1.3M12 9.4h3M8.8 13.3l.7.7 1.2-1.3M12 13.4h3" />
    </Svg>
  ),
  /** phone linked to a box: works with your phone management tools */
  phoneLink: (
    <Svg>
      <rect x="2.5" y="3.5" width="9" height="15" rx="2.2" />
      <rect x="14.5" y="8" width="7" height="8" rx="1.5" />
      <path d="M11.5 12h3" />
    </Svg>
  ),
  /** phone with a download arrow: hands-free set-up */
  phoneDownload: (
    <Svg>
      {PHONE}
      <path d="M12 8v6M9.6 11.8 12 14.2l2.4-2.4" />
      <path d="M9.4 16.6h5.2" />
    </Svg>
  ),
  /** phone with no signal, still protected: works offline */
  phoneOffline: (
    <Svg>
      {PHONE}
      <path d="m9 9 6 6M9.5 12.6a3.5 3.5 0 0 1 1.2-1M13.6 11.3a3.5 3.5 0 0 1 .9.7" />
    </Svg>
  ),
};

export type IconName = keyof typeof ICONS;

export function FeatureIcon({ name }: { name: IconName }) {
  return <span className="ficon">{ICONS[name]}</span>;
}

/** a small phone glyph that sits in a line of text */
export function PhoneInline() {
  return (
    <svg className="phone-inline" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}
