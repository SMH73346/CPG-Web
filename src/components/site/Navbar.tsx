'use client';

/* Sticky header: logo, links, the helpline number and the free-consultation button.
   On small screens the links fold into a panel (closes on link click / Escape). */

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export type NavKey = 'home' | 'packages' | 'sell' | 'about' | 'contact';

const LINKS: { key: NavKey; href: string; label: string }[] = [
  { key: 'packages', href: '/#packages', label: 'Packages' },
  { key: 'sell', href: '/what-we-sell/', label: 'What we sell' },
  { key: 'about', href: '/about/', label: 'About us' },
  { key: 'contact', href: '/contact/', label: 'Contact' },
];

export default function Navbar({ active }: { active?: NavKey }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeydown);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeydown);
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
          {LINKS.map((l, i) => (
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
          ))}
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
