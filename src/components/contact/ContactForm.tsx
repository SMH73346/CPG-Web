'use client';

/* Contact form: preselects the service from ?service=…, shows the helpline when
   "I think I've been hacked" is chosen, checks the fields in plain English, then
   shows a thank-you message. This preview doesn't send anything yet.
   [CONFIRM: where form submissions go (email inbox / CRM)] */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const SERVICES: { value: string; label: string }[] = [
  { value: 'consultation', label: 'Free consultation: not sure yet' },
  { value: 'bronze', label: 'Bronze Package' },
  { value: 'silver', label: 'Silver Package' },
  { value: 'gold', label: 'Gold Package' },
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

type FieldId = 'cf-name' | 'cf-email' | 'cf-service' | 'cf-message' | 'cf-consent';
const REQUIRED: FieldId[] = ['cf-name', 'cf-email', 'cf-service', 'cf-message', 'cf-consent'];
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const noSubscribe = () => () => {};

/** The ?service=… value, if it names one of the options ('' on the server). */
function presetService(search: string) {
  try {
    const clean = new URLSearchParams(search).get('service')?.replace(/[^a-z0-9-]/gi, '');
    return clean && SERVICES.some((s) => s.value === clean) ? clean : '';
  } catch {
    return '';
  }
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const search = useSyncExternalStore(
    noSubscribe,
    () => window.location.search,
    () => '',
  );
  const [chosen, setChosen] = useState<string | null>(null);
  const service = chosen ?? presetService(search);
  const [submitted, setSubmitted] = useState(false);
  const [invalid, setInvalid] = useState<Partial<Record<FieldId, boolean>>>({});
  const [done, setDone] = useState(false);
  // a short "sending" moment so the click visibly does something
  const [sending, setSending] = useState(false);
  const [name, setName] = useState('there');

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  function field(id: FieldId) {
    return formRef.current?.querySelector<Field>('#' + id) ?? null;
  }

  function check(id: FieldId) {
    const el = field(id);
    if (!el) return true;
    const ok =
      el instanceof HTMLInputElement && el.type === 'checkbox'
        ? el.checked
        : el.checkValidity() && String(el.value).trim() !== '';
    setInvalid((prev) => ({ ...prev, [id]: !ok }));
    return ok;
  }

  // re-check while the person corrects a field (on input, not on blur), so an
  // error disappearing never shifts the Submit button away from their click
  const recheck = (e: React.SyntheticEvent<Field>) => {
    if (submitted) check(e.currentTarget.id as FieldId);
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    let firstBad: Field | null = null;
    for (const id of REQUIRED) {
      if (!check(id) && !firstBad) firstBad = field(id);
    }
    if (firstBad) {
      firstBad.focus();
      return;
    }
    const first = (field('cf-name')?.value || '').trim().split(' ')[0];
    if (first) setName(first);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDone(true);
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setDone(true);
    }, 700);
  }

  const aria = (id: FieldId) => ({
    'aria-describedby': `${id}-err`,
    'aria-invalid': invalid[id] === undefined ? undefined : invalid[id],
  });

  return (
    <>
      <form
        ref={formRef}
        className="contact-form"
        action="#"
        method="post"
        noValidate
        hidden={done}
        onSubmit={onSubmit}
      >
        <div className="contact-form__row">
          <div className="field">
            <label htmlFor="cf-name">
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              {...aria('cf-name')}
              onInput={recheck}
            />
            <p className="field__error" id="cf-name-err" hidden={!invalid['cf-name']}>
              Please tell us your name.
            </p>
          </div>
          <div className="field">
            <label htmlFor="cf-email">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              {...aria('cf-email')}
              onInput={recheck}
            />
            <p className="field__error" id="cf-email-err" hidden={!invalid['cf-email']}>
              Please enter a valid email address, like name@company.co.uk.
            </p>
          </div>
        </div>
        <div className="contact-form__row">
          <div className="field">
            <label htmlFor="cf-business">
              Business name <span className="field__opt">(if applicable)</span>
            </label>
            <input id="cf-business" name="business" type="text" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="cf-phone">
              Phone <span className="field__opt">(optional)</span>
            </label>
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="cf-service">
            Service you require <span aria-hidden="true">*</span>
          </label>
          <div className="select">
            <select
              id="cf-service"
              name="service"
              required
              {...aria('cf-service')}
              value={service}
              onChange={(e) => {
                setChosen(e.target.value);
                recheck(e);
              }}
            >
              <option value="" disabled>
                Please select a service
              </option>
              {SERVICES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <p className="field__error" id="cf-service-err" hidden={!invalid['cf-service']}>
            Please choose a service, or &ldquo;Free consultation: not sure yet&rdquo;.
          </p>
          <p className="field__hint field__hint--urgent" id="cf-hacked-hint" hidden={service !== 'hacked'}>
            If you&rsquo;ve been hacked, please call our 24-hour helpline now on{' '}
            <a href="tel:+442081545600">0208 154 5600</a>. It&rsquo;s faster than waiting for a reply.
          </p>
        </div>
        <div className="field">
          <label htmlFor="cf-message">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            required
            {...aria('cf-message')}
            onInput={recheck}
          />
          <p className="field__error" id="cf-message-err" hidden={!invalid['cf-message']}>
            Please add a short message so we know how to help.
          </p>
        </div>
        <div className="check">
          <input
            id="cf-consent"
            name="consent"
            type="checkbox"
            required
            {...aria('cf-consent')}
            onChange={recheck}
          />
          <label htmlFor="cf-consent">
            I&rsquo;m happy for Cyber Protection Group to contact me about my enquiry. See our{' '}
            <a href="#">privacy policy</a>.
          </label>
        </div>
        <p className="field__error" id="cf-consent-err" hidden={!invalid['cf-consent']}>
          Please tick the box so we can reply to you.
        </p>
        <button
          className={`btn contact-form__submit${sending ? ' is-loading' : ''}`}
          type="submit"
          aria-busy={sending || undefined}
          disabled={sending}
        >
          Protect your business today
        </button>
      </form>

      <div ref={doneRef} className="contact-form__done" role="status" tabIndex={-1} hidden={!done}>
        <h3>
          Thanks, <span data-name="">{name}</span>. Message received.
        </h3>
        <p>
          We&rsquo;ll get back to you within one working day, in plain English.{' '}
          <span className="confirm">SAMPLE: CONFIRM reply time; this preview doesn&rsquo;t send anything yet</span>
        </p>
      </div>
    </>
  );
}
