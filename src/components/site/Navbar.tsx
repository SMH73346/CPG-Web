'use client';

/* Sticky header: logo, links, the helpline number and the free-consultation button.
   On small screens the links fold into a panel (closes on link click / Escape). */

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export type NavKey = 'home' | 'packages' | 'training' | 'sell' | 'team' | 'contact';

/* Order and labels from the client's change list (Dec 2026). */
const LINKS: { key: NavKey; href: string; label: string }[] = [
  { key: 'sell', href: '/what-we-sell/', label: 'What we sell' },
  { key: 'team', href: '/who-we-are/', label: 'Who we are' },
  { key: 'packages', href: '/#packages', label: 'Cyber packages' },
  { key: 'training', href: '/cyber-training/', label: 'Cyber training' },
  { key: 'contact', href: '/contact/', label: 'Contact us' },
];

/* "Cyber packages" opens a small menu of the package pages. */
const PACKAGE_LINKS = [
  { href: '/packages/bronze/', label: 'Bronze (Starter)' },
  { href: '/packages/silver/', label: 'Silver (SME)' },
  { href: '/packages/gold/', label: 'Gold (Enterprise)' },
];

export default function Navbar({ active }: { active?: NavKey }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      setDropOpen((was) => {
        // hand focus back to the button that opened the menu
        if (was) dropRef.current?.querySelector('button')?.focus();
        return false;
      });
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDropOpen(false);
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
            l.key === 'packages' ? (
              <div
                key={l.key}
                ref={dropRef}
                className={`nav__drop${dropOpen ? ' is-open' : ''}`}
                style={{ '--i': i } as React.CSSProperties}
                onBlur={(e) => {
                  // close when focus leaves the menu (tabbing past it)
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropOpen(false);
                }}
              >
                <button
                  type="button"
                  className={`nav__drop-btn${active === l.key ? ' is-active' : ''}`}
                  aria-expanded={dropOpen}
                  aria-controls="nav-packages"
                  onClick={() => setDropOpen((o) => !o)}
                >
                  {l.label}
                  <svg className="nav__chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <ul className="nav__menu" id="nav-packages" hidden={!dropOpen}>
                  {PACKAGE_LINKS.map((p) => (
                    <li key={p.href}>
                      <Link
                        href={p.href}
                        onClick={() => {
                          setDropOpen(false);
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
          <a className="nav__sos nav__sos--menu" href="tel:+442081545600" style={{ '--i': LINKS.length } as React.CSSProperties}>
            Been hacked? 0208 154 5600
          </a>
        </nav>
        <div className="nav__right">
          <a className="nav__sos" href="tel:+442081545600" aria-label="Been hacked? Call 0208 154 5600">
            <span className="nav__sos-dot" aria-hidden="true" />
            0208 154 5600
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
