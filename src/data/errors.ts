// 404 page: the words you meet when a web page goes missing, in plain English.
// Generic web definitions written for this page, plus three terms from the cyber dictionary.
import { DICTIONARY } from './dictionary';
import type { ChipData } from './types';

const CAT = 'When the web goes wrong';

export const ERROR_TERMS: ChipData = {
  '404 Not Found?': {
    category: CAT,
    title: '404 Not Found',
    definition:
      'The code a website sends back when the page you asked for isn’t there. The website itself is working fine; that one page just doesn’t exist (any more).',
    example: 'Clicking an old bookmark for a page that has since been renamed or deleted.',
  },
  'Broken Link?': {
    category: CAT,
    title: 'Broken link',
    definition: 'A link that points to a page that has moved or no longer exists, so clicking it ends in an error.',
    example: 'A “Read our brochure” link in a three-year-old email that now leads nowhere.',
  },
  'Link Rot?': {
    category: CAT,
    title: 'Link rot',
    definition: 'The slow decay of the web: over time, more and more old links stop working as pages move or disappear.',
    example: 'Half the links in an old blog post now lead to error pages.',
  },
  'URL?': {
    category: CAT,
    title: 'URL (web address)',
    definition: 'The address of a page on the web: the text you see in the bar at the top of your browser.',
    example: 'cyberprotection.co.uk/contact/ is the URL of our contact page.',
  },
  'Domain?': {
    category: CAT,
    title: 'Domain name',
    definition: 'The main, human-friendly name of a website, the bit you buy and renew, such as cyberprotection.co.uk.',
    example: 'Every page on our site lives under the same domain, with a different path after it.',
  },
  'Redirect?': {
    category: CAT,
    title: 'Redirect',
    definition: 'An automatic forwarding notice: when a page moves, the website sends visitors from the old address to the new one.',
    example: 'Typing an old page address and landing on its new home without noticing.',
  },
  'Cache?': {
    category: CAT,
    title: 'Cache',
    definition: 'A stored copy of a page kept by your browser so it loads faster next time. Sometimes it shows you an out-of-date version.',
    example: 'A page still looks the same after it was updated, until you refresh it.',
  },
  'DNS?': {
    category: CAT,
    title: 'DNS (Domain Name System)',
    definition: 'The internet’s phone book: it turns a website name you can remember into the number computers use to find it.',
    example: 'You type cyberprotection.co.uk and DNS quietly looks up which server to ask.',
  },
  'Server?': {
    category: CAT,
    title: 'Server',
    definition: 'A computer that stores a website and sends its pages to anyone who asks for them.',
    example: 'When you open this page, a server somewhere sends it to your browser.',
  },
  '500 Server Error?': {
    category: CAT,
    title: '500 Internal Server Error',
    definition: 'The website itself went wrong while building the page. Unlike a 404, the problem is on their side, not the address.',
    example: 'An online shop shows an error page during a big sale because it is overloaded.',
  },
  'Timeout?': {
    category: CAT,
    title: 'Timeout',
    definition: 'Your browser waited for a reply from a website for so long that it gave up.',
    example: 'A page spins for a minute, then says “This site can’t be reached”.',
  },
  'HTTPS?': {
    category: CAT,
    title: 'HTTPS',
    definition: 'The secure version of a web connection: what you send and receive is scrambled so others on the network can’t read it. Look for the padlock.',
    example: 'Your bank’s website address starts with https:// and shows a padlock.',
  },
  'Typosquatting?': DICTIONARY['Typosquatting?'],
  'Phishing?': DICTIONARY['Phishing?'],
  'Spoofing?': DICTIONARY['Spoofing?'],
};
