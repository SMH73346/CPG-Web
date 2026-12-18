/* Mobile phone protection: the stolen details that drift down the stage (client copy, mobile_phone_page.docx,
   Dec 2026, word for word; only the stray space in "26.03 .67" removed). Mrs Smith is made up.
   Each chip opens a pop-up saying how the hacker got it. Those stories are DRAFTS by us, waiting for the client. */

export type LeakIcon = 'person' | 'house' | 'cake' | 'cart' | 'bank' | 'card' | 'id' | 'car';

export interface Leak {
  id: string;
  /** the bold part of the chip (the client's label, or the whole line when it has none) */
  label: string;
  /** the rest of the chip, if any */
  value?: string;
  icon: LeakIcon;
  /** pop-up: how they got it */
  how: string;
  /** pop-up: what would have stopped it (from the CPG/Cynet datasheet) */
  stop: string;
}

export const LEAKS: Leak[] = [
  {
    id: 'name',
    label: 'Mrs R. Smith',
    icon: 'person',
    how: 'Your name was the easy bit. It’s on your phone’s contact card, in your email signature and in every app you’ve signed into. Once they were in your phone, it was the first thing they saw.',
    stop: 'Device protection spots someone breaking into your phone, and shuts them out.',
  },
  {
    id: 'address',
    label: '27 Acacia Avenue, London SW1',
    icon: 'house',
    how: 'A text said: “Your parcel couldn’t be delivered. Confirm your address here.” You were expecting a parcel, so you tapped the link and typed it in. The page was fake.',
    stop: 'Phishing protection catches fake links in texts and emails before the page even opens.',
  },
  {
    id: 'dob',
    label: 'Date of Birth:',
    value: '26.03.67',
    icon: 'cake',
    how: 'The same fake parcel page asked you to “confirm your identity” with your date of birth. It looked official, so you did.',
    stop: 'Phishing protection blocks fake websites, however official they look.',
  },
  {
    id: 'shopping',
    label: 'Shopping Account:',
    value: 'Username: RSM1; Password: D3nyAcc3ss!',
    icon: 'cart',
    how: 'That free photo-editing app you downloaded quietly recorded everything you typed, including this password. And because you use it elsewhere too, that’s more than one account gone.',
    stop: 'App protection finds risky apps and blocks them before they can spy on you.',
  },
  {
    id: 'business-bank',
    label: 'Business Bank:',
    value: 'Sort code: 20-76-90  Account: 123476652',
    icon: 'bank',
    how: 'You checked your business account on the café’s free Wi-Fi. Except the “free Wi-Fi” belonged to the hacker, and the bank login page it showed you was a copy.',
    stop: 'Network protection warns you about dodgy Wi-Fi and keeps you safe on it.',
  },
  {
    id: 'personal-bank',
    label: 'Personal Account:',
    value: 'Sort Code: 40-04-23 Account: 61116095',
    icon: 'card',
    how: 'A text “from your bank” said there was a suspicious payment and to log in now. You were worried, so you did, on a fake banking page.',
    stop: 'Phishing protection spots scam texts pretending to be your bank.',
  },
  {
    id: 'ni',
    label: 'National Insurance No:',
    value: 'YZ 1234765',
    icon: 'id',
    how: 'Remember the photo you took of your payslip? Once the hacker was in your phone, they went through your photos. Your National Insurance number was on it.',
    stop: 'Device protection removes the intruder automatically, before they can go through your photos.',
  },
  {
    id: 'licence',
    label: 'Driver’s Licence:',
    value: 'SMITH0603267RS9DF 6',
    icon: 'car',
    how: 'Another photo: the one you took of your licence when you hired a car. Hackers search phones for exactly this kind of picture.',
    stop: 'Device protection removes the intruder automatically, before they can go through your photos.',
  },
];

/* Chips on the stage: all eight, then the first two again so every column has company on wide screens (like Who we are); phones show the eight once. */
export const LEAK_CHIPS: Leak[] = [...LEAKS, LEAKS[0], LEAKS[1]];
