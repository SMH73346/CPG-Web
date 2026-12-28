'use client';

/* Home stage: 36 drifting jargon chips (9 ruled lines x 4). The other dictionary terms
   wait in a queue; each lap ends off-screen, and the chip then takes the next queued
   word (its old word goes to the back). A focused or hovered chip is skipped.
   With reduced motion nothing drifts, so every word is shown as a still cloud. */

import { useEffect, useRef, useState } from 'react';
import { driftSlot } from '@/lib/drift';
import DriftStage from './DriftStage';
import { useJargon } from './JargonContext';

const ROWS = 9;
const PER_ROW = 4;
/* the original chip colourways, one per row, in the original hero order */
const TONES = ['acid', 'blue', 'magenta', 'cloud', 'blue', 'acid', 'cloud', 'magenta', 'blue'];

const INITIAL = [
  '2FA / MFA?', 'Firewall?', 'Data Breach?', 'Password Manager?', 'Endpoint Protection?', 'Encryption?',
  'DDoS Attack?', 'Phishing?', 'Ransomware Attack?', 'Spoofing?', 'Zero-Day?', 'Dark Web?',
  'Malware?', 'Social Engineering?', 'VPN?', 'Spyware?', 'Keylogger?', 'Supply Chain Attack?',
  'Biometrics?', 'Antivirus?', 'Security Patch?', 'Pen Test?', 'Credential Stuffing?', 'MFA Fatigue?',
  'Insider Threat?', 'Passkey?', 'Shadow IT?', 'Zero Trust?', 'SIM Swapping?', 'Trojan?',
  'Typosquatting?', 'Attack Surface?', 'Botnet?', 'Adware?', 'Virus?', 'Data Loss Prevention?',
];

const SPEAK = (
  <>
    <span className="not-phone">
      Take your mouse, click on any Cyber Term above, and hey presto, Plain English will be revealed.
    </span>
    <span className="only-phone">Press any cyber term above and, hey presto, Plain English will be revealed.</span>
  </>
);

export default function JargonHero({ intro }: { intro?: React.ReactNode }) {
  const { data, openFor } = useJargon();
  const labelsRef = useRef<string[]>(INITIAL);
  const [labels, setLabels] = useState<string[]>(INITIAL);
  const [extras, setExtras] = useState<string[]>([]);
  // terms not on screen wait here, in dictionary order
  const [initialQueue] = useState(() => Object.keys(data).filter((k) => !INITIAL.includes(k)));
  const queue = useRef<string[]>(initialQueue);

  useEffect(() => {
    // no animation = no swapping, so the still cloud simply shows every word
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const raf = requestAnimationFrame(() => {
      setExtras(queue.current);
      queue.current = [];
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  function onIteration(e: React.AnimationEvent<HTMLDivElement>) {
    const chip = e.target as HTMLElement;
    const idx = Number(chip.dataset.idx);
    if (!queue.current.length || !chip.classList.contains('chip') || Number.isNaN(idx)) return;
    if (chip === document.activeElement || chip.matches(':hover')) return;
    // hidden chips (small screens) don't swap, so they keep their word
    if (getComputedStyle(chip).visibility === 'hidden') return;
    queue.current.push(labelsRef.current[idx]);
    const next = [...labelsRef.current];
    next[idx] = queue.current.shift()!;
    labelsRef.current = next;
    setLabels(next);
  }

  return (
    <DriftStage
      variant="terms"
      rows={ROWS}
      fieldLabel="Cyber terms: select one to see what it means in plain English"
      onIteration={onIteration}
      intro={intro}
      speak={SPEAK}
      speakLabel={SPEAK}
      plain="Good game?"
    >
      {labels.map((label, i) => {
        const d = driftSlot(i, ROWS, PER_ROW, 64);
        return (
          <button
            key={i}
            type="button"
            className={`chip chip--${d.depth} chip--${TONES[i % ROWS]}`}
            data-idx={i}
            data-slot={d.slot}
            style={d.style}
            aria-haspopup="dialog"
            onClick={(e) => openFor(label, e.currentTarget)}
          >
            {label}
          </button>
        );
      })}
      {extras.map((label) => (
        <button
          key={label}
          type="button"
          className={`chip chip--mid chip--${TONES[extras.indexOf(label) % TONES.length]}`}
          aria-haspopup="dialog"
          onClick={(e) => openFor(label, e.currentTarget)}
        >
          {label}
        </button>
      ))}
    </DriftStage>
  );
}
