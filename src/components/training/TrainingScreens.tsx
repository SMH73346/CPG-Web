'use client';

/* The three boxes on Cyber training: real screens from the Elephant course (client, Dec 2026),
   cropped. The login shot has had a staff email address replaced with a sample one.
   Pressing a picture opens it larger. */

import { useRef } from 'react';
import { CloseIcon } from '../site/icons';

const SCREENS = [
  {
    src: 'elephant-login.webp',
    w: 692,
    h: 532,
    title: 'Elephant',
    heading: 'Elephant login',
    text: 'Log in to our online e-learning platform.',
    alt: 'The Elephant user portal, with username and password boxes and a Sign In button',
  },
  {
    src: 'cyber-course.webp',
    w: 1040,
    h: 800,
    title: 'Cyber course',
    heading: 'Cyber course',
    text: 'Take the course remotely, one module at a time.',
    alt: 'A page from the course, titled Cyber Security, with cartoon figures showing protection, detection and response',
  },
  {
    src: 'multiple-choice.webp',
    w: 713,
    h: 548,
    title: 'Module 1 assessment',
    heading: 'Multiple choice',
    text: 'Answer a few questions at the end of each module.',
    alt: 'The Module 1 assessment. Question 1 asks: What is Faketivism? There are three answers to choose from',
  },
];

function Screen({ src, w, h, title, heading, text, alt }: (typeof SCREENS)[number]) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="screen" aria-label={`Enlarge picture: ${heading}`} onClick={() => dialog.current?.showModal()}>
        <span className="screen__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/training/${src}`} alt={alt} width={w} height={h} loading="lazy" />
      </button>
      <h3 className="h3 screens__heading">{heading}</h3>
      <p className="screens__text">{text}</p>

      {/* the dark backdrop closes it, like the site's other pop-ups */}
      <dialog
        ref={dialog}
        className="shot"
        aria-label={heading}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="shot__card" style={{ '--w': w, '--h': h } as React.CSSProperties}>
          <form method="dialog">
            <button className="icon-btn shot__close" aria-label="Close">
              <CloseIcon />
            </button>
          </form>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/training/${src}`} alt={alt} width={w} height={h} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export default function TrainingScreens() {
  return (
    <ol className="screens" data-stagger="140">
      {SCREENS.map((s) => (
        <li key={s.src}>
          <Screen {...s} />
        </li>
      ))}
    </ol>
  );
}
