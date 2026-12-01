'use client';

/* "Reveal the jargon": shared state for the definition pop-up (#chip-modal).
   Each page passes its own data (dictionary, package features, ...) and pop-up labels.
   Hero chips and inline term buttons call openFor(key, element). */

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import type { ChipData, ChipInfo, ChipLabels } from '@/data/types';

interface JargonState {
  data: ChipData;
  labels: ChipLabels;
  info: ChipInfo | null;
  isOpen: boolean;
  openFor: (key: string, el: HTMLElement | null) => void;
  close: (restoreFocus?: boolean) => void;
}

const JargonContext = createContext<JargonState | null>(null);

export function useJargon() {
  const ctx = useContext(JargonContext);
  if (!ctx) throw new Error('useJargon must be used inside <JargonProvider>');
  return ctx;
}

export function JargonProvider({
  data = {},
  labels = {},
  children,
}: {
  data?: ChipData;
  labels?: ChipLabels;
  children: React.ReactNode;
}) {
  // the pop-up keeps its last content while it fades out
  const [info, setInfo] = useState<ChipInfo | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);

  const openFor = useCallback(
    (key: string, el: HTMLElement | null) => {
      const next = data[key];
      if (!next) return;
      lastFocus.current = el;
      setInfo(next);
      setIsOpen(true);
    },
    [data],
  );

  const close = useCallback((restoreFocus = true) => {
    setIsOpen(false);
    const el = lastFocus.current;
    lastFocus.current = null;
    if (restoreFocus && el && typeof el.focus === 'function') el.focus();
  }, []);

  const value = useMemo(
    () => ({ data, labels, info, isOpen, openFor, close }),
    [data, labels, info, isOpen, openFor, close],
  );

  return <JargonContext.Provider value={value}>{children}</JargonContext.Provider>;
}
