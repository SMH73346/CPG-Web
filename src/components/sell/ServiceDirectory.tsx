'use client';

/* What we sell: the full list, filterable by the company that delivers it.
   Each entry opens the same plain-English pop-up as the drifting chips. */

import { useState } from 'react';
import { SERVICES } from '@/data/sell-services';
import { useServices } from './ServiceContext';
import ServiceIcon from './ServiceIcon';

const PROVIDERS = Array.from(new Set(SERVICES.map((s) => s.provider)));

export default function ServiceDirectory() {
  const { openService } = useServices();
  const [provider, setProvider] = useState<string>('all');
  // after the first filter change, the list re-deals its cards each time
  const [dealt, setDealt] = useState(false);
  const list = provider === 'all' ? SERVICES : SERVICES.filter((s) => s.provider === provider);

  return (
    <>
      <div className="filter" role="group" aria-label="Show services from">
        {['all', ...PROVIDERS].map((p) => {
          const count = p === 'all' ? SERVICES.length : SERVICES.filter((s) => s.provider === p).length;
          return (
            <button
              key={p}
              type="button"
              className="filter__btn"
              aria-pressed={provider === p}
              onClick={() => {
                setProvider(p);
                setDealt(true);
              }}
            >
              {p === 'all' ? 'Everything' : p}
              <span className="filter__count">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="visually-hidden" role="status">
        Showing {list.length} services
      </p>
      <ul
        key={provider}
        className={`directory${dealt ? ' directory--deal' : ''}`}
        data-stagger={dealt ? undefined : '35'}
      >
        {list.map((s, i) => (
          <li key={s.id} style={{ '--i': i } as React.CSSProperties}>
            <button className="listing" type="button" aria-haspopup="dialog" onClick={() => openService(s)}>
              <span className={`avatar avatar--md avatar--tone${s.tone}`} aria-hidden="true">
                <ServiceIcon name={s.icon} />
              </span>
              <span className="listing__body">
                <span className="listing__name">{s.name}</span>
                <span className="listing__by">{s.provider}</span>
                {s.line && <span className="listing__line">{s.line}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
