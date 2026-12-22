/* Drifting chips: every chip rides one ruled line (row) of the stage, right to left.
   Chips on the same row share a duration and are spaced by phase, so they never collide.
   The stage sets --row-h, --rows and the keyframes; each chip only needs these vars. */

import type { CSSProperties } from 'react';

export type Depth = 'near' | 'mid' | 'far';

export interface DriftSlot {
  style: CSSProperties;
  depth: Depth;
  /** position along its row: 0 .. perRow-1 (CSS hides the later slots on small screens) */
  slot: number;
}

/** Jump a chip that is still arriving straight to its place (only for chips that arrive once, not drifting ones). */
export function settle(el: Element) {
  el.getAnimations().forEach((a) => a.finish());
}

const DEPTHS: Depth[] = ['near', 'mid', 'far'];

/**
 * @param i       chip index
 * @param rows    number of ruled lines
 * @param perRow  chips sharing a line
 * @param base    seconds for one lap of the slowest line (desktop)
 */
export function driftSlot(i: number, rows: number, perRow: number, base = 60): DriftSlot {
  const row = i % rows;
  const slot = Math.floor(i / rows) % perRow;
  // rows run at different speeds (deterministic, so server and client agree)
  const speed = [1, 0.78, 0.9, 0.7, 0.96, 0.82, 0.74, 0.88, 0.8, 0.92, 0.76, 0.86][row % 12];
  const dur = Math.round(base * speed * 10) / 10;
  const phase = ((slot / perRow + row * 0.137) % 1).toFixed(3);
  const depth = DEPTHS[(row + slot * 2) % 3];
  return {
    style: { '--row': row, '--dur': `${dur}s`, '--phase': phase } as CSSProperties,
    depth,
    slot,
  };
}

/* ---------- Who we are: chips fall down columns, top to bottom (client choice, Dec 2026) ----------
   Each chip gets a column, speed and phase for three layouts at once (5 columns on desktop,
   3 on tablets, 2 on phones); site.css picks the set for the screen width.
   Chips in one column share a speed and are spaced evenly by phase, so they never collide. */
export function fallSlot(i: number, n: number, base = 24): { style: CSSProperties; depth: Depth } {
  const style: Record<string, string | number> = {};
  for (const cols of [5, 3, 2]) {
    const col = i % cols;
    const inCol = Math.ceil((n - col) / cols);
    const k = Math.floor(i / cols);
    const speed = [1, 0.84, 0.93, 0.78, 0.9][col % 5];
    style[`--c${cols}`] = col;
    style[`--d${cols}`] = `${Math.round(base * speed * 10) / 10}s`;
    style[`--p${cols}`] = ((k / inCol + col * 0.23) % 1).toFixed(3);
  }
  return { style: style as CSSProperties, depth: DEPTHS[i % 3] };
}
