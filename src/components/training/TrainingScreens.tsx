/* The three boxes on Cyber training: the course's own words, redrawn in the CPG look
   (client, Dec 2026; originally Elephant screenshots).
   Pressing a picture opens it larger. */

import EnlargeImage from '../site/EnlargeImage';

const SCREENS = [
  {
    src: 'course-login.webp',
    w: 1040,
    h: 800,
    title: 'CPG',
    heading: 'CPG login',
    text: 'Log in to our online e-learning platform.',
    alt: 'The CPG user portal, with username and password boxes and a Sign In button',
  },
  {
    src: 'cyber-course.webp',
    w: 1040,
    h: 800,
    title: 'Cyber course',
    heading: 'Cyber course',
    text: 'Take the course remotely, one module at a time.',
    alt: 'A page from the course, titled Cyber Security, with icons for protection, detection and response',
  },
  {
    src: 'multiple-choice.webp',
    w: 1040,
    h: 800,
    title: 'Module 1 assessment',
    heading: 'Multiple choice',
    text: 'Answer a few questions at the end of each module.',
    alt: 'The Module 1 assessment. Question 1 asks: What is Faketivism? There are three answers to choose from',
  },
];

function Screen({ src, w, h, title, heading, text, alt }: (typeof SCREENS)[number]) {
  return (
    <>
      <EnlargeImage className="screen" src={`/images/training/${src}`} alt={alt} w={w} h={h} label={heading}>
        <span className="screen__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{title}</span>
        </span>
      </EnlargeImage>
      <h3 className="h3 screens__heading">{heading}</h3>
      <p className="screens__text">{text}</p>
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
