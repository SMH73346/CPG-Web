/* The contact form's rules, shared by the form (src/components/contact/ContactForm.tsx)
   and the server that emails it (worker/index.ts), so the two can't disagree. */

export const SERVICES: { value: string; label: string }[] = [
  { value: 'consultation', label: 'Free consultation: not sure yet' },
  { value: 'bronze', label: 'Bronze Package' },
  { value: 'silver', label: 'Silver Package' },
  { value: 'gold', label: 'Gold Package' },
  { value: 'website-security-check', label: 'Website Security Check' },
  { value: 'mobile-protection', label: 'Mobile phone protection' },
  { value: 'cyber-essentials', label: 'Cyber Essentials' },
  { value: 'cyber-essentials-plus', label: 'Cyber Essentials Plus' },
  { value: 'cyber-infosec-training', label: 'Cyber and Infosec Training' },
  { value: 'software-development', label: 'Software Development' },
  { value: 'software-support', label: 'Software Support' },
  { value: 'website-design', label: 'Website Design' },
  { value: 'website-content-creation', label: 'Website Content Creation' },
  { value: 'outsourced-it', label: 'Outsourced IT Department' },
  { value: 'e-commerce-websites', label: 'E-Commerce Websites' },
  { value: 'website-hosting', label: 'Website Hosting' },
  { value: 'hacked', label: 'I think I’ve been hacked' },
];

export const WEBSITE_CHECK = 'website-security-check';

/** Looks like a website address, with or without https:// (an HTML pattern attribute) */
export const WEBSITE_PATTERN = String.raw`\s*([Hh][Tt][Tt][Pp][Ss]?:\/\/)?([^\s\/.@]+\.)+[^\s\/.@]{2,}(\/\S*)?\s*`;

/** Longest answer allowed in each field */
export const MAX = {
  name: 100,
  email: 254,
  business: 150,
  phone: 30,
  service: 50,
  website: 300,
  message: 5000,
  consent: 3,
};
export type Field = keyof typeof MAX;

/** The fields that need fixing, in the order they appear on the form. */
export function invalidFields(answers: Partial<Record<Field, unknown>>): Field[] {
  const v = (f: Field) => String(answers[f] ?? '').trim();
  const isCheck = v('service') === WEBSITE_CHECK;
  const digits = v('phone').replace(/\D/g, '').length;
  const ok: Record<Field, boolean> = {
    name: v('name') !== '' && !/https?:|www\./i.test(v('name')),
    email: /^[^\s@,;<>]+@([^\s@.,;<>]+\.)+[^\s@.,;<>]{2,}$/.test(v('email')),
    business: true,
    phone: v('phone') === '' || (/^[\d\s()+.\-ext]+$/i.test(v('phone')) && digits >= 7 && digits <= 20),
    service: SERVICES.some((s) => s.value === v('service')),
    // needed for a website check, optional for everything else
    website: v('website') === '' ? !isCheck : new RegExp(`^(?:${WEBSITE_PATTERN})$`).test(v('website')),
    // we already know what a website check is about, so a message is optional there
    message: isCheck || v('message') !== '',
    consent: v('consent') === 'on',
  };
  const order: Field[] = ['name', 'email', 'business', 'phone', 'service', 'website', 'message', 'consent'];
  return order.filter((f) => !ok[f] || v(f).length > MAX[f]);
}
