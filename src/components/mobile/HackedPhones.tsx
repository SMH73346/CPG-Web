/* Mobile protection, left of the intro (client, 21 Dec 2026): an iPhone and an Android phone, tilted and
   overlapping like the brochure picture, each showing a home screen of everyday apps (Mail, Bank, Shopping...).
   The icons are our own simple drawings: no real apps' logos.
   The phones float gently; they stop with the stage's Pause button and for reduced motion. */

type Glyph =
  | 'mail' | 'bank' | 'briefcase' | 'bag' | 'photo' | 'camera' | 'map' | 'wallet' | 'calendar' | 'note'
  | 'sun' | 'play' | 'heart' | 'chat' | 'folder' | 'gear' | 'phone' | 'bubble' | 'compass' | 'music'
  | 'car' | 'news' | 'food' | 'run';

const GLYPHS: Record<Glyph, React.ReactNode> = {
  mail: <><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="m4 7.5 8 5.5 8-5.5" /></>,
  bank: <path d="M4 9.5 12 5l8 4.5H4ZM5.5 19h13M7 11.5v5M10.3 11.5v5M13.7 11.5v5M17 11.5v5" />,
  briefcase: <><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M4 13h16" /></>,
  bag: <><path d="M6 8h12l-1 11H7L6 8Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>,
  photo: <><circle cx="12" cy="12" r="2.6" /><path d="M12 5v4M12 15v4M5 12h4M15 12h4M7.1 7.1l2.8 2.8M14.1 14.1l2.8 2.8M7.1 16.9l2.8-2.8M14.1 9.9l2.8-2.8" /></>,
  camera: <><path d="M4 8.5h3.2L9 6h6l1.8 2.5H20V18H4z" /><circle cx="12" cy="12.8" r="3.2" /></>,
  map: <><path d="M4 6.5 9 4.5l6 2 5-2v13l-5 2-6-2-5 2z" /><path d="M9 4.5v13M15 6.5v13" /></>,
  wallet: <><rect x="4" y="6.5" width="16" height="12" rx="2.5" /><path d="M4 10h16M15.5 14h2" /></>,
  calendar: <><rect x="4.5" y="5.5" width="15" height="14" rx="2.5" /><path d="M4.5 10h15M9 4v3M15 4v3" /></>,
  note: <><path d="M6 4.5h12v15H6z" /><path d="M9 9h6M9 12.5h6M9 16h3.5" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" /></>,
  play: <><rect x="4" y="6" width="16" height="12" rx="3" /><path d="m10.5 9.5 4 2.5-4 2.5z" /></>,
  heart: <path d="M12 19s-7-4.3-7-9.3A3.8 3.8 0 0 1 12 7.6a3.8 3.8 0 0 1 7 2.1c0 5-7 9.3-7 9.3Z" />,
  chat: <><path d="M5 6.5h14v9H10l-4 3v-3H5z" /><path d="M8.5 11h7" /></>,
  folder: <path d="M4 7.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h7A1.5 1.5 0 0 1 20 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2M6.7 6.7l1.4 1.4M15.9 15.9l1.4 1.4M6.7 17.3l1.4-1.4M15.9 8.1l1.4-1.4" /></>,
  phone: <path d="M8 4.5h2.5l1.2 3.5-1.8 1.3a9.5 9.5 0 0 0 4.8 4.8l1.3-1.8 3.5 1.2V16a3 3 0 0 1-3 3A13 13 0 0 1 5 7.5a3 3 0 0 1 3-3Z" />,
  bubble: <path d="M12 5c4.4 0 8 2.8 8 6.3s-3.6 6.2-8 6.2c-.9 0-1.8-.1-2.6-.3L5.5 19l1-3.2C5 14.6 4 13 4 11.3 4 7.8 7.6 5 12 5Z" />,
  compass: <><circle cx="12" cy="12" r="7.5" /><path d="m14.8 9.2-1.6 4-4 1.6 1.6-4z" /></>,
  music: <><path d="M10 17V6.5l8-1.5v10" /><circle cx="8" cy="17" r="2" /><circle cx="16" cy="15" r="2" /></>,
  car: <><path d="M5 15v-3l2-4.5h10L19 12v3" /><path d="M4 15h16v2.5H4zM5 12h14" /></>,
  news: <><rect x="4.5" y="5" width="15" height="14" rx="2" /><path d="M8 9h8M8 12h8M8 15h5" /></>,
  food: <path d="M8 4v6a2 2 0 0 0 4 0V4M10 10v10M16 4c-1.5 1-2 3-2 6h2v10" />,
  run: <><circle cx="14" cy="5.5" r="1.6" /><path d="m9 20 2.5-5 2.5 2v4M8 11l3-3 3 1 2 3 2.5.5M11.5 15 10 11" /></>,
};

interface App {
  label: string;
  glyph: Glyph;
  /** two colours for the icon's background */
  bg: [string, string];
  badge?: number;
  /** one of the apps Mrs Smith's details came from */
  leak?: boolean;
}

const IOS_APPS: App[] = [
  { label: 'Mail', glyph: 'mail', bg: ['#4fa3ff', '#1b6fe0'], badge: 3, leak: true },
  { label: 'Bank', glyph: 'bank', bg: ['#25c1d9', '#0a7aa8'], leak: true },
  { label: 'Business Bank', glyph: 'briefcase', bg: ['#3b4a6b', '#1c2742'], leak: true },
  { label: 'Shopping', glyph: 'bag', bg: ['#ffb347', '#f07b10'], leak: true },
  { label: 'Photos', glyph: 'photo', bg: ['#ffffff', '#e8ecf4'], leak: true },
  { label: 'Camera', glyph: 'camera', bg: ['#8a93a6', '#4d5568'] },
  { label: 'Maps', glyph: 'map', bg: ['#7ee08a', '#2fae5a'] },
  { label: 'Wallet', glyph: 'wallet', bg: ['#2b2f3a', '#0f1218'], leak: true },
  { label: 'Calendar', glyph: 'calendar', bg: ['#ffffff', '#eef1f6'] },
  { label: 'Notes', glyph: 'note', bg: ['#ffe27a', '#f5c518'] },
  { label: 'Weather', glyph: 'sun', bg: ['#6cc4ff', '#2f7fe8'] },
  { label: 'Video', glyph: 'play', bg: ['#ff6b6b', '#d92d3a'], badge: 12 },
  { label: 'Social', glyph: 'heart', bg: ['#ff7ab6', '#c2328f'], badge: 4 },
  { label: 'Chat', glyph: 'chat', bg: ['#62e39a', '#1ea85f'] },
  { label: 'Files', glyph: 'folder', bg: ['#ffffff', '#eaf2ff'] },
  { label: 'Settings', glyph: 'gear', bg: ['#a7aebd', '#6b7385'] },
  { label: 'Taxi', glyph: 'car', bg: ['#222', '#000'] },
  { label: 'Food', glyph: 'food', bg: ['#ff6b6b', '#c62828'] },
  { label: 'News', glyph: 'news', bg: ['#ff8a65', '#e64a19'] },
  { label: 'Fitness', glyph: 'run', bg: ['#b9f26b', '#5fae1e'] },
];
const IOS_DOCK: App[] = [
  { label: 'Phone', glyph: 'phone', bg: ['#6ef08f', '#21b14b'] },
  { label: 'Messages', glyph: 'bubble', bg: ['#6ef08f', '#21b14b'] },
  { label: 'Browser', glyph: 'compass', bg: ['#ffffff', '#e8f0ff'] },
  { label: 'Music', glyph: 'music', bg: ['#ff6b81', '#e3263f'] },
];

const ANDROID_APPS: App[] = [
  { label: 'Bank', glyph: 'bank', bg: ['#25c1d9', '#0a7aa8'], leak: true },
  { label: 'Mail', glyph: 'mail', bg: ['#ffffff', '#eef2f8'], badge: 9, leak: true },
  { label: 'Shopping', glyph: 'bag', bg: ['#ffb347', '#f07b10'], leak: true },
  { label: 'Business Bank', glyph: 'briefcase', bg: ['#3b4a6b', '#1c2742'], leak: true },
  { label: 'Taxi', glyph: 'car', bg: ['#222', '#000'] },
  { label: 'News', glyph: 'news', bg: ['#ff8a65', '#e64a19'] },
  { label: 'Food', glyph: 'food', bg: ['#ff6b6b', '#c62828'] },
  { label: 'Photos', glyph: 'photo', bg: ['#ffffff', '#eef2f8'], leak: true },
  { label: 'Maps', glyph: 'map', bg: ['#7ee08a', '#2fae5a'] },
  { label: 'Wallet', glyph: 'wallet', bg: ['#4b5bd6', '#27339a'], leak: true },
  { label: 'Fitness', glyph: 'run', bg: ['#b9f26b', '#5fae1e'] },
  { label: 'Video', glyph: 'play', bg: ['#ff6b6b', '#d92d3a'] },
  { label: 'Calendar', glyph: 'calendar', bg: ['#6ea8ff', '#2d6fe0'] },
  { label: 'Notes', glyph: 'note', bg: ['#ffe27a', '#f5c518'] },
  { label: 'Files', glyph: 'folder', bg: ['#6ec6ff', '#1e88e5'] },
  { label: 'Settings', glyph: 'gear', bg: ['#a7aebd', '#6b7385'] },
  { label: 'Chat', glyph: 'chat', bg: ['#62e39a', '#1ea85f'], badge: 2 },
  { label: 'Social', glyph: 'heart', bg: ['#ff7ab6', '#c2328f'] },
  { label: 'Weather', glyph: 'sun', bg: ['#6cc4ff', '#2f7fe8'] },
  { label: 'Music', glyph: 'music', bg: ['#ff6b81', '#e3263f'] },
];
const ANDROID_DOCK: App[] = [
  { label: 'Phone', glyph: 'phone', bg: ['#6ea8ff', '#2d6fe0'] },
  { label: 'Messages', glyph: 'bubble', bg: ['#6ea8ff', '#2d6fe0'] },
  { label: 'Browser', glyph: 'compass', bg: ['#ffffff', '#eef2f8'] },
  { label: 'Camera', glyph: 'camera', bg: ['#8a93a6', '#4d5568'] },
];

/** icons on a light background get a dark glyph */
const DARK_GLYPH = new Set(['#ffffff', '#ffe27a', '#b9f26b']);

function Icon({ app, dock }: { app: App; dock?: boolean }) {
  const dark = DARK_GLYPH.has(app.bg[0]);
  return (
    <li className={`app${app.leak ? ' app--leak' : ''}`}>
      <span
        className="app__icon"
        style={{ background: `linear-gradient(160deg, ${app.bg[0]}, ${app.bg[1]})`, color: dark ? '#1f2a44' : '#fff' }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {GLYPHS[app.glyph]}
        </svg>
        {app.badge && <span className="app__badge">{app.badge}</span>}
      </span>
      {!dock && <span className="app__label">{app.label}</span>}
    </li>
  );
}

function Screen({ apps, dock, os }: { apps: App[]; dock: App[]; os: 'ios' | 'android' }) {
  return (
    <div className="phone__screen">
      <div className="phone__status">
        <span>{os === 'ios' ? '09:41' : '9:41'}</span>
        {os === 'ios' ? <span className="phone__island" /> : <span className="phone__punch" />}
        <span className="phone__signal">
          <i />
          <i />
          <i />
          <b />
        </span>
      </div>
      <ul className="phone__grid">
        {apps.map((a) => (
          <Icon key={a.label} app={a} />
        ))}
      </ul>
      {os === 'android' ? <div className="phone__search">Search</div> : <div className="phone__dots"><i /><i /></div>}
      <ul className="phone__dock">
        {dock.map((a) => (
          <Icon key={a.label} app={a} dock />
        ))}
      </ul>
      {os === 'android' && <div className="phone__gesture" />}
    </div>
  );
}

export default function HackedPhones() {
  return (
    <div
      className="phones phones--float"
      role="img"
      aria-label="An Android phone and an iPhone, each showing a home screen full of everyday apps: mail, banking, shopping, photos and more."
    >
      <div className="phone phone--android">
        <Screen apps={ANDROID_APPS} dock={ANDROID_DOCK} os="android" />
      </div>
      <div className="phone phone--ios">
        <Screen apps={IOS_APPS} dock={IOS_DOCK} os="ios" />
      </div>
    </div>
  );
}
