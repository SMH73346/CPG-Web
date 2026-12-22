/* "Decode": scrambles an element's text into place, left to right, like cyber-speak
   settling into plain English. Works on every text node inside the element, so nested
   spans keep their styling. Call only when motion is allowed. */

/* letters and digits only: symbols like / - < = can open line breaks inside a word,
   which made the heading re-wrap (and shift the layout) while it scrambled */
const NOISE = 'ABCDEFGHKMNPRSTVXZ0123456789';

/* One run per element at a time. Starting a new run while the last one was still
   scrambling used to read the half-scrambled text as the "real" text, so the heading
   stayed garbled for good (e.g. scrolling the heading out of view and back in quickly).
   Now the running one is stopped (real text put back) before the next one starts. */
const running = new WeakMap<HTMLElement, () => void>();

/** stepMs: how often the not-yet-settled letters change (0 = every frame, the site's usual fast flicker;
    the Mobile protection heading uses a calmer step) */
export function decode(el: HTMLElement, duration = 700, stepMs = 0): () => void {
  running.get(el)?.();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: { node: Text; text: string; start: number }[] = [];
  let total = 0;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.nodeValue ?? '';
    if (!text.trim()) continue;
    nodes.push({ node: n as Text, text, start: total });
    total += text.length;
  }
  if (!total) return () => {};

  let raf = 0;
  let lastStep = -Infinity;
  const t0 = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    if (t < 1 && now - lastStep < stepMs) {
      raf = requestAnimationFrame(tick);
      return;
    }
    lastStep = now;
    const fixed = Math.floor(t * total);
    for (const { node, text, start } of nodes) {
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += start + i < fixed || ch === ' ' ? ch : NOISE[(Math.random() * NOISE.length) | 0];
      }
      node.nodeValue = out;
    }
    if (t < 1) raf = requestAnimationFrame(tick);
    else if (running.get(el) === stop) running.delete(el);
  };
  raf = requestAnimationFrame(tick);

  // stop early: put the real text back
  const stop = () => {
    cancelAnimationFrame(raf);
    for (const { node, text } of nodes) node.nodeValue = text;
    if (running.get(el) === stop) running.delete(el);
  };
  running.set(el, stop);
  return stop;
}
