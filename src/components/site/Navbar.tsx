'use client';

/* Sticky header: logo, links, the helpline number and the free-consultation button.
   On small screens the links fold into a panel (closes on link click / Escape). */

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PhoneIcon } from './icons';
import { LEGAL } from '@/data/legal';

export type NavKey = 'home' | 'packages' | 'training' | 'sell' | 'team' | 'mobile' | 'contact';

/* Order and labels from the client's change list (Dec 2026); Mobile protection added 18 Dec 2026. */
const LINKS: { key: NavKey; href: string; label: string }[] = [
  { key: 'sell', href: '/what-we-sell/', label: 'What we sell' },
  { key: 'team', href: '/who-we-are/', label: 'Who we are' },
  { key: 'packages', href: '/#packages', label: 'Cyber packages' },
  { key: 'training', href: '/cyber-training/', label: 'Cyber training' },
  { key: 'mobile', href: '/mobile-protection/', label: 'Mobile protection' },
  { key: 'contact', href: '/contact/', label: 'Contact us' },
];

/* Links that open a small menu instead of going straight to a page: "Cyber packages" lists the package pages. */
const MENUS: Partial<Record<NavKey, { href: string; label: string }[]>> = {
  packages: [
    { href: '/packages/bronze/', label: 'Bronze (Starter)' },
    { href: '/packages/silver/', label: 'Silver (SME)' },
    { href: '/packages/gold/', label: 'Gold (Enterprise)' },
  ],
};

export default function Navbar({ active }: { active?: NavKey }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** which menu is open, if any */
  const [dropOpen, setDropOpen] = useState<NavKey | null>(null);
  const dropRefs = useRef<Partial<Record<NavKey, HTMLDivElement | null>>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      setDropOpen((was) => {
        // hand focus back to the button that opened the menu
        if (was) dropRefs.current[was]?.querySelector('button')?.focus();
        return null;
      });
    };
    const onPointerDown = (e: PointerEvent) => {
      const inside = Object.values(dropRefs.current).some((el) => el?.contains(e.target as Node));
      if (!inside) setDropOpen(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', onPointerDown);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeydown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <header
      className={`nav${open ? ' is-open' : ''}${scrolled ? ' is-scrolled' : ''}`}
      style={{ viewTransitionName: 'site-header' }}
    >
      <div className="wrap nav__inner">
        <Link className="nav__brand" href="/" aria-label="Cyber Protection Group, home">
          {/* the client's logo, with its white lettering recoloured navy for this light header */}
          <Image
            src="/images/cpg-logo-on-light.png"
            alt="Cyber Protection Group"
            width={570}
            height={171}
            sizes="156px"
            loading="eager"
            fetchPriority="high"
          />
        </Link>
        <nav className="nav__links" id="primary-nav" aria-label="Primary">
          {LINKS.map((l, i) =>
            MENUS[l.key] ? (
              <div
                key={l.key}
                ref={(el) => {
                  dropRefs.current[l.key] = el;
                }}
                className={`nav__drop${dropOpen === l.key ? ' is-open' : ''}`}
                style={{ '--i': i } as React.CSSProperties}
                onBlur={(e) => {
                  // close when focus leaves the menu (tabbing past it)
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropOpen(null);
                }}
              >
                <button
                  type="button"
                  className={`nav__drop-btn${active === l.key ? ' is-active' : ''}`}
                  aria-expanded={dropOpen === l.key}
                  aria-controls={`nav-${l.key}`}
                  onClick={() => setDropOpen((o) => (o === l.key ? null : l.key))}
                >
                  {l.label}
                  <svg className="nav__chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <ul className="nav__menu" id={`nav-${l.key}`} hidden={dropOpen !== l.key}>
                  {MENUS[l.key]!.map((p) => (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        onClick={() => {
                          setDropOpen(null);
                          setOpen(false);
                        }}
                      >
                        {p.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link
                key={l.key}
                href={l.href}
                style={{ '--i': i } as React.CSSProperties}
                className={active === l.key ? 'is-active' : undefined}
                aria-current={active === l.key ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ),
          )}
          <a className="nav__sos nav__sos--menu" href={LEGAL.helplineHref} style={{ '--i': LINKS.length } as React.CSSProperties}>
            Been hacked? {LEGAL.helpline}
          </a>
        </nav>
        <div className="nav__right">
          <a className="nav__sos" href={LEGAL.helplineHref} aria-label={`Been hacked? Call ${LEGAL.helpline}`}>
            <PhoneIcon />
            {LEGAL.helpline}
          </a>
          <Link className="btn btn--primary btn--sm" href="/contact/">
            Free consultation
          </Link>
          <button
            className="nav__toggle"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav__bars" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
