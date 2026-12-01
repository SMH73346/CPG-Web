/** 18 ticks, the first `on` filled: how much of the full protection list a tier covers. */
export default function Meter({ on, total = 18, label }: { on: number; total?: number; label?: string }) {
  return (
    <span className="meter" role="img" aria-label={label ?? `${on} of ${total} protections`} data-inview="">
      {/* --i lets the ticks fill one after another when the meter scrolls into view */}
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < on ? 'is-on' : undefined} style={{ '--i': i } as React.CSSProperties} />
      ))}
    </span>
  );
}
