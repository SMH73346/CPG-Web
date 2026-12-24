'use client';

/* Contact form: preselects the service from ?service=…, fills in the website address from ?website=…
   (needed for "Website Security Check", optional for the rest), shows the helpline when
   "I think I've been hacked" is chosen, checks the fields in plain English, sends them to
   worker/index.ts, which emails CPG, then shows a thank-you message. */

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { invalidFields, MAX, SERVICES, WEBSITE_CHECK, WEBSITE_PATTERN, type Field } from '@/lib/enquiry';
import { LEGAL } from '@/data/legal';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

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
  const [website, setWebsite] = useState<string | null>(null);
  const isCheck = service === WEBSITE_CHECK;
  const [submitted, setSubmitted] = useState(false);
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [name, setName] = useState('there');
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const answers = () => Object.fromEntries(new FormData(formRef.current!)) as Record<string, string>;

  // re-check while the person corrects a field (on input, not on blur), so an
  // error disappearing never shifts the Submit button away from their click
  const recheck = (...fields: Field[]) => {
    if (!submitted) return;
    const bad = invalidFields(answers());
    setInvalid((prev) => ({ ...prev, ...Object.fromEntries(fields.map((f) => [f, bad.includes(f)])) }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSubmitted(true);
    setFailed(false);
    const data = answers();
    const bad = invalidFields(data);
    setInvalid(Object.fromEntries(Object.keys(MAX).map((f) => [f, bad.includes(f as Field)])));
    if (bad.length) {
      formRef.current?.querySelector<Control>(`#cf-${bad[0]}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - opened.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setName(data.name.trim().split(' ')[0]);
      setDone(true);
    } catch {
      setFailed(true); // everything they typed stays in the form
    }
    setSending(false);
  }

  const aria = (f: Field) => ({
    maxLength: f === 'service' || f === 'consent' ? undefined : MAX[f], // text boxes only
    'aria-describedby': `cf-${f}-err`,
    'aria-invalid': invalid[f] === undefined ? undefined : invalid[f],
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
              {...aria('name')}
              onInput={() => recheck('name')}
            />
            <p className="field__error" id="cf-name-err" hidden={!invalid.name}>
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
              {...aria('email')}
              onInput={() => recheck('email')}
            />
            <p className="field__error" id="cf-email-err" hidden={!invalid.email}>
              Please enter a valid email address, like name@company.co.uk.
            </p>
          </div>
        </div>
        <div className="contact-form__row">
          <div className="field">
            <label htmlFor="cf-business">
              Business name <span className="field__opt">(if applicable)</span>
            </label>
            <input id="cf-business" name="business" type="text" autoComplete="organization" maxLength={MAX.business} />
          </div>
          <div className="field">
            <label htmlFor="cf-phone">
              Phone <span className="field__opt">(optional)</span>
            </label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              {...aria('phone')}
              onInput={() => recheck('phone')}
            />
            <p className="field__error" id="cf-phone-err" hidden={!invalid.phone}>
              Please check the phone number, or leave it empty.
            </p>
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
              {...aria('service')}
              value={service}
              onChange={(e) => {
                setChosen(e.target.value);
                recheck('service', 'website', 'message');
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
          <p className="field__error" id="cf-service-err" hidden={!invalid.service}>
            Please choose a service, or &ldquo;Free consultation: not sure yet&rdquo;.
          </p>
          <p className="field__hint field__hint--urgent" id="cf-hacked-hint" hidden={service !== 'hacked'}>
            If you&rsquo;ve been hacked, please call our 24-hour helpline now on{' '}
            <a href={LEGAL.helplineHref}>{LEGAL.helpline}</a>. It&rsquo;s faster than waiting for a reply.
          </p>
        </div>
        <div className="field">
          <label htmlFor="cf-website">
            Website URL {isCheck ? <span aria-hidden="true">*</span> : <span className="field__opt">(optional)</span>}
          </label>
          <input
            id="cf-website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="www.yourcompany.co.uk"
            required={isCheck}
            pattern={WEBSITE_PATTERN}
            {...aria('website')}
            value={website ?? new URLSearchParams(search).get('website')?.trim() ?? ''}
            onChange={(e) => {
              setWebsite(e.target.value);
              recheck('website');
            }}
          />
          <p className="field__error" id="cf-website-err" hidden={!invalid.website}>
            Please enter a website address, like www.yourcompany.co.uk.
          </p>
          {isCheck && (
            <p className="field__hint">
              The check is a one-off £99. We&rsquo;ll send you an invoice or payment link by email.
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="cf-message">
            Message {isCheck ? <span className="field__opt">(optional)</span> : <span aria-hidden="true">*</span>}
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            required={!isCheck}
            {...aria('message')}
            onInput={() => recheck('message')}
          />
          <p className="field__error" id="cf-message-err" hidden={!invalid.message}>
            Please add a short message so we know how to help.
          </p>
        </div>
        <div className="check">
          <input
            id="cf-consent"
            name="consent"
            type="checkbox"
            required
            {...aria('consent')}
            onChange={() => recheck('consent')}
          />
          <label htmlFor="cf-consent">
            I&rsquo;m happy for Cyber Protection Group to contact me about my enquiry. See our{' '}
            <Link href="/privacy-policy/">privacy policy</Link>.
          </label>
        </div>
        <p className="field__error" id="cf-consent-err" hidden={!invalid.consent}>
          Please tick the box so we can reply to you.
        </p>
        {/* a trap for spam bots: people never see it, so anything typed here is a bot */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor="cf-leave-empty">Leave this empty</label>
          <input id="cf-leave-empty" name="leave_empty" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <p className="field__error contact-form__failed" role="alert" hidden={!failed}>
          Sorry, your message didn&rsquo;t send. Please try again, or email us at{' '}
          <a href="mailto:sales@cyberprotectiongroup.co.uk">sales@cyberprotectiongroup.co.uk</a>.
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
          We&rsquo;ll get back to you within one working day, in plain English.
        </p>
      </div>
    </>
  );
}
