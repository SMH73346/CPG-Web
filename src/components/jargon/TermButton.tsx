'use client';

import { useJargon } from './JargonContext';

/** Inline term (package pages): click to reveal the jargon in the pop-up. */
export default function TermButton({ term, children }: { term: string; children: React.ReactNode }) {
  const { openFor } = useJargon();
  return (
    <button
      className="term-btn"
      type="button"
      data-term={term}
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openFor(term, e.currentTarget);
      }}
    >
      {children}
    </button>
  );
}
