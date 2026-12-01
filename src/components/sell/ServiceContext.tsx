'use client';

/* What we sell: a service either names its own rich <dialog> (s.dialog) or fills
   the shared #service-modal. */

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Service } from '@/data/types';
import { openDialog } from '../site/DialogBackdrop';

interface ServiceState {
  current: Service | null;
  openService: (s: Service) => void;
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

  const value = useMemo(() => ({ current, openService }), [current, openService]);
  return <ServiceContext.Provider value={value}>{children}</ServiceContext.Provider>;
}
