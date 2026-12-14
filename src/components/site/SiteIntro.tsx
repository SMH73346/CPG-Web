'use client';

/* Cinematic intro, Home only: the video plays full screen, the logo and heading arrive over it,
   the video slows to a still, the picture, logo and heading
   then part down the middle as two flat screens, which slide off to the sides to show the website.

   Whether it plays is decided in <head> (src/lib/intro.ts). When it doesn't, this is display:none
   and no video is downloaded. Timings are the T table; the looks are in src/styles/intro.css.
   The video file itself carries the focus pull (0.6-2.1s) and the slow-down to a still (3.5-4.6s),
   so both are smooth everywhere and cost the browser nothing. */

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { INTRO_DONE, introIsOn, introWanted } from '@/lib/intro';

/* one sentence, shown as a headline and a line beneath it */
const HEADING = ['Shield Your Business', 'from Cyber Threats with Real-Time, Robust Protection.'];
const FIRST_LINE_WORDS = HEADING[0].split(' ').length;

/* milliseconds from the moment the video starts */
const T = {
  logo: 1200,
  heading: 2700,
  still: 4600, // the video has come to rest
  open: 6800, // the still has held for 2.2s: the screens part
  openFor: 3200, // = --open-for in intro.css
  skipFor: 1200, // pressed Skip: the same, but quick (= its --open-for)
};
/* if the video hasn't started by now (slow line, autoplay blocked), carry on over the poster */
const VIDEO_PATIENCE = 2500;

type Phase = 'wait' | 'video' | 'logo' | 'heading' | 'still' | 'open';

/* logo, rule and heading. copy = the motionless duplicates on the two screens */
function Lockup({ copy = false }: { copy?: boolean }) {
  return (
    <div className="intro__lockup">
      <div className="intro__logo">
        <div className="intro__logo-in">
          {/* the same picture three times, clipped to the castle, the letters and the name.
              Lazy, so it isn't fetched on visits where the intro doesn't play. */}
          {(['mark', 'letters', 'name'] as const).map((part) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={part}
              className={`intro__logo-part intro__logo-part--${part}`}
              src="/images/cpg-logo.png"
              alt={part === 'letters' && !copy ? 'Cyber Protection Group' : ''}
              width={570}
              height={171}
              loading="lazy"
            />
          ))}
          {!copy && <span className="intro__sheen" aria-hidden="true" />}
        </div>
      </div>
      <div className="intro__words">
        <span className="intro__rule" aria-hidden="true" />
        <p className="intro__heading">
          {!copy && <span className="visually-hidden">{HEADING.join(' ')}</span>}
          {HEADING.map((line, l) => (
            <span key={l} className={`intro__line intro__line--${l + 1}`} aria-hidden="true">
              {line.split(' ').map((word, i) => (
                <span key={i}>
                  {i > 0 && ' '}
                  <span className="intro__word">
                    <span style={{ '--i': i + l * (FIRST_LINE_WORDS + 1) } as React.CSSProperties}>{word}</span>
                  </span>
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

type IntroWindow = Window & { __cpgIntro?: boolean };

let teardown: number | undefined;

function finish() {
  const root = document.documentElement;
  if (!root.classList.contains('intro-on')) return;
  root.classList.remove('intro-on', 'intro-open');
  document.querySelector('[data-site]')?.removeAttribute('inert');
  window.dispatchEvent(new Event(INTRO_DONE));
}

export default function SiteIntro() {
  const [phase, setPhase] = useState<Phase>('wait');
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const leaveRef = useRef<() => void>(() => {});

  // arrived at Home from another page (header logo, Home link, back button): cover it before it paints
  useLayoutEffect(() => {
    if (!introIsOn() && introWanted()) document.documentElement.classList.add('intro-on');
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const site = document.querySelector('[data-site]');
    if (!introIsOn() || !video) return;

    // (React's development double-run unmounts and remounts: only a real unmount may clean up)
    window.clearTimeout(teardown);
    (window as IntroWindow).__cpgIntro = true;
    site?.setAttribute('inert', '');

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const poster = new Image();
    let started = false;
    let leaving = false;

    /* the background as it is right now (video or poster, under the navy veil), as one picture */
    function takeStill() {
      const still = document.createElement('canvas');
      const scale = Math.min(1, 1600 / Math.max(window.innerWidth, window.innerHeight));
      const w = (still.width = Math.round(window.innerWidth * scale));
      const h = (still.height = Math.round(window.innerHeight * scale));
      const c = still.getContext('2d');
      if (!c || !video) return null;
      c.fillStyle = '#061026';
      c.fillRect(0, 0, w, h);
      const ready = video.readyState >= 2 && video.videoWidth > 0;
      const [src, sw, sh] = ready
        ? [video, video.videoWidth, video.videoHeight]
        : [poster, poster.naturalWidth, poster.naturalHeight];
      if (sw && sh) {
        const k = Math.max(w / sw, h / sh); // object-fit: cover
        c.drawImage(src, (w - sw * k) / 2, (h - sh * k) / 2, sw * k, sh * k);
      }
      // the veil, as .intro__scrim draws it
      const scrim = rootRef.current?.querySelector('.intro__scrim');
      c.globalAlpha = scrim ? Number(getComputedStyle(scrim).opacity) : 1;
      c.fillStyle = 'rgba(6, 16, 38, 0.34)';
      c.fillRect(0, 0, w, h);
      c.translate(w / 2, h / 2);
      c.scale(w * 0.62, h * 0.62);
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      glow.addColorStop(0, 'rgba(6, 16, 38, 0.72)');
      glow.addColorStop(1, 'rgba(6, 16, 38, 0)');
      c.fillStyle = glow;
      c.fillRect(-1, -1, 2, 2);
      return still;
    }

    /* the two screens take over from the live scene, looking exactly the same, then slide away */
    function open(openFor = T.openFor) {
      const root = rootRef.current;
      video?.pause();
      const still = takeStill();
      if (root && still) {
        root.querySelectorAll('canvas').forEach((c) => {
          c.width = still.width;
          c.height = still.height;
          c.getContext('2d')?.drawImage(still, 0, 0);
        });
        // skipped early: only show the parts that had already appeared
        root.dataset.at = root.dataset.phase;
        root.style.setProperty('--open-for', `${openFor}ms`);
      }
      document.documentElement.classList.add('intro-open'); // also unlocks scrolling
      setPhase('open');
      at(openFor * 0.6, () => site?.removeAttribute('inert')); // usable before the screens have quite gone
      at(openFor, finish);
    }

    function start() {
      if (started || leaving) return;
      started = true;
      setPhase('video');
      at(T.logo, () => setPhase('logo'));
      at(T.heading, () => setPhase('heading'));
      at(T.still, () => setPhase('still'));
      at(T.open, () => open());
    }

    /* Skip button or Escape: straight to the screens parting, from wherever we are */
    leaveRef.current = () => {
      if (leaving) return;
      leaving = true;
      if (document.documentElement.classList.contains('intro-open')) return;
      timers.forEach(clearTimeout);
      open(T.skipFor);
    };

    function begin() {
      if (!video) return;
      const small = window.matchMedia('(max-aspect-ratio: 3/4)').matches;
      poster.src = small ? '/intro/cpg-intro-mobile-poster.webp' : '/intro/cpg-intro-poster.webp'; // already on screen
      video.src = small ? '/intro/cpg-intro-mobile.mp4' : '/intro/cpg-intro.mp4';
      video.addEventListener('playing', start, { once: true });
      video.play().catch(() => {}); // blocked (e.g. low-power mode): the patience timer takes over
      at(VIDEO_PATIENCE, start);
    }

    // opened in a background tab: wait until someone is looking
    const onVisible = () => {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisible);
      begin();
    };
    if (document.hidden) document.addEventListener('visibilitychange', onVisible);
    else begin();

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && leaveRef.current();
    document.addEventListener('keydown', onKey);

    return () => {
      timers.forEach(clearTimeout);
      video.removeEventListener('playing', start);
      document.removeEventListener('visibilitychange', onVisible);
      document.removeEventListener('keydown', onKey);
      teardown = window.setTimeout(finish, 0);
    };
  }, []);

  return (
    <div ref={rootRef} className="intro" data-phase={phase} role="region" aria-label="Introduction">
      <div className="intro__scene">
        <video ref={videoRef} className="intro__media" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="intro__scrim" />
      </div>

      <Lockup />

      {/* the two screens: the same picture twice, each showing its own half */}
      {(['l', 'r'] as const).map((side) => (
        <div key={side} className={`intro__screen intro__screen--${side}`} aria-hidden="true">
          <div className="intro__face">
            <div className="intro__whole">
              <canvas className="intro__media" />
              <Lockup copy />
            </div>
          </div>
        </div>
      ))}

      <button className="intro__skip" type="button" onClick={() => leaveRef.current()}>
        Skip intro
      </button>
    </div>
  );
}
