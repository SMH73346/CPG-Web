/* Mobile phone protection: Mrs Smith's stolen details, hanging on strings down the stage
   (client list, 21 Dec 2026, in this order; only the stray space in "26.03 .67" removed). Mrs Smith is made up.
   Each chip: the stolen detail big on the first line, a small heading under it.
   Each chip opens a pop-up saying how the hacker got it. Those stories are DRAFTS by us, waiting for the client. */

export type LeakIcon = 'person' | 'house' | 'pin' | 'cake' | 'cart' | 'bank' | 'card' | 'id' | 'car';

export interface Leak {
  id: string;
  /** the stolen detail: big, first line */
  text: string;
  /** what it is: small, second line */
  tag: string;
  icon: LeakIcon;
  /** pop-up: how they got it */
  how: string;
  /** pop-up: what would have stopped it (from the CPG/Cynet datasheet) */
  stop: string;
}

const PARCEL =
  'A text said: “Your parcel couldn’t be delivered. Confirm your address here.” You were expecting a parcel, so you tapped the link and typed it in. The page was fake.';
const PARCEL_STOP = 'Phishing protection catches fake links in texts and emails before the page even opens.';
const WIFI =
  'You checked your bank account on the café’s free Wi-Fi. Except the “free Wi-Fi” belonged to the hacker, and the bank login page it showed you was a copy.';
const WIFI_STOP = 'Network protection warns you about dodgy Wi-Fi and keeps you safe on it.';

export const LEAKS: Leak[] = [
  {
    id: 'name',
    text: 'Mrs R. Smith',
    tag: 'Name',
    icon: 'person',
    how: 'Your name was the easy bit. It’s on your phone’s contact card, in your email signature and in every app you’ve signed into. Once they were in your phone, it was the first thing they saw.',
    stop: 'Device protection spots someone breaking into your phone, and shuts them out.',
  },
  { id: 'address', text: '27 Acacia Avenue,', tag: 'Address', icon: 'house', how: PARCEL, stop: PARCEL_STOP },
  { id: 'postcode', text: 'London SW1', tag: 'Postcode', icon: 'pin', how: PARCEL, stop: PARCEL_STOP },
  {
    id: 'dob',
    text: '26.03.67',
    tag: 'Date of Birth',
    icon: 'cake',
    how: 'The same fake parcel page asked you to “confirm your identity” with your date of birth. It looked official, so you did.',
    stop: 'Phishing protection blocks fake websites, however official they look.',
  },
  {
    id: 'password',
    text: 'Password: D3nyAcc3ss!',
    tag: 'Online Shopping',
    icon: 'cart',
    how: 'That free photo-editing app you downloaded quietly recorded everything you typed, including this password. And because you use it elsewhere too, that’s more than one account gone.',
    stop: 'App protection finds risky apps and blocks them before they can spy on you.',
  },
  { id: 'account', text: 'Account: 123476652', tag: 'Bank', icon: 'bank', how: WIFI, stop: WIFI_STOP },
  { id: 'sort-code', text: 'Sort code: 20-76-90', tag: 'Bank', icon: 'card', how: WIFI, stop: WIFI_STOP },
  {
    id: 'ni',
    text: 'YZ 1234765',
    tag: 'NI No.',
    icon: 'id',
    how: 'Remember the photo you took of your payslip? Once the hacker was in your phone, they went through your photos. Your National Insurance number was on it.',
    stop: 'Device protection removes the intruder automatically, before they can go through your photos.',
  },
  {
    id: 'licence',
    text: 'SMITH0603267RS9DF 6',
    tag: 'Driver’s Licence',
    icon: 'car',
    how: 'Another photo: the one you took of your licence when you hired a car. Hackers search phones for exactly this kind of picture.',
    stop: 'Device protection removes the intruder automatically, before they can go through your photos.',
  },
];
