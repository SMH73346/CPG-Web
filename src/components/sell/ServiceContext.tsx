'use client';

/* What we sell: a service either names its own rich <dialog> (s.dialog) or fills
   the shared #service-modal. The drifting chips don't open a pop-up: they "spotlight" the
   service, and the directory below scrolls to it and highlights it. */

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Service } from '@/data/types';
import { openDialog } from '../site/DialogBackdrop';

interface ServiceState {
  current: Service | null;
  openService: (s: Service) => void;
  /** the service a chip last pointed at; n changes on every click, so the same chip can repeat */
  spotlight: { id: string; n: number } | null;
  spotlightService: (id: string) => void;
}

const ServiceContext = createContext<ServiceState | null>(null);

export function useServices() {
  const ctx = useContext(ServiceContext);
  if (!ctx) throw new Error('useServices must be used inside <ServiceProvider>');
  return ctx;
}

export function ServiceProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Service | null>(null);

  const openService = useCallback((s: Service) => {
    if (s.dialog) {
      openDialog(s.dialog);
      return;
    }
    setCurrent(s);
    // let React fill the shared pop-up, then show it
    requestAnimationFrame(() => openDialog('service-modal'));
  }, []);

  const [spotlight, setSpotlight] = useState<{ id: string; n: number } | null>(null);
  const spotlightService = useCallback((id: string) => {
    setSpotlight((prev) => ({ id, n: (prev?.n ?? 0) + 1 }));
  }, []);

  const value = useMemo(
    () => ({ current, openService, spotlight, spotlightService }),
    [current, openService, spotlight, spotlightService],
  );
  return <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>;
}
