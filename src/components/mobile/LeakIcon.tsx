/* Small icons for Mrs Smith's chips and pop-ups. 24px grid, currentColor, decorative. */

import type { LeakIcon as Name } from '@/data/mrs-smith';

const PATHS: Record<Name, React.ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
    </>
  ),
  house: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.5V20h12V9.5M10 20v-5h4v5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  cake: (
    <>
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M4 15c2 1.4 4 1.4 6 0s4-1.4 6 0 3 1 4 .4M12 11V7.5M12 4.2c.9.9.9 2.2 0 2.6-.9-.4-.9-1.7 0-2.6Z" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.4l2.2 11h10.2L20 7.5H6.3" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  bank: (
    <>
      <path d="M3.5 9 12 4l8.5 5h-17ZM5 20h14M6.5 11.5V17M10 11.5V17M14 11.5V17M17.5 11.5V17" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18M7 14.5h4" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="11" r="2" />
      <path d="M5.5 16a3 3 0 0 1 6 0M14 10h4M14 13.5h3" />
    </>
  ),
  car: (
    <>
      <path d="M5 16V12l2-4.5h10L19 12v4" />
      <path d="M3.5 16h17v2.5h-17zM5 12h14" />
      <circle cx="8" cy="14" r=".6" fill="currentColor" />
      <circle cx="16" cy="14" r=".6" fill="currentColor" />
    </>
  ),
};

export default function LeakIcon({ name }: { name: Name }) {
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
      {PATHS[name]}
    </svg>
  );
}
