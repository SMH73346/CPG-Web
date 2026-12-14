'use client';

/* "Download PDF": opens a pop-up asking for contact details, checks them in plain
   English, then downloads the cyber dictionary and says thanks.
   [CONFIRM: where the details go (email inbox / CRM); nothing is sent yet]
   [CONFIRM: the real dictionary PDF; public/downloads/cpg-cyber-dictionary.pdf is a stand-in] */

import Link from 'next/link';
import { useRef, useState } from 'react';
import { CloseIcon } from '../site/icons';

const PDF = '/downloads/cpg-cyber-dictionary.pdf';

type FieldId = 'dl-company' | 'dl-name' | 'dl-phone' | 'dl-email';

const FIELDS: { id: FieldId; label: string; type: string; auto: string; error: string }[] = [
  { id: 'dl-company', label: 'Company Name', type: 'text', auto: 'organization', error: 'Please tell us your company name.' },
  { id: 'dl-name', label: 'Contact Name', type: 'text', auto: 'name', error: 'Please tell us your name.' },
  { id: 'dl-phone', label: 'Phone Number', type: 'tel', auto: 'tel', error: 'Please enter a phone number we can reach you on.' },
  {
    id: 'dl-email',
    label: 'Email Address',
    type: 'email',
    auto: 'email',
    error: 'Please enter a valid email address, like name@company.co.uk.',
  },
];

export default function DictionaryDownload() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [invalid, setInvalid] = useState<Partial<Record<FieldId, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  function open() {
    setDone(false);
    dialogRef.current?.showModal();
  }

  function check(id: FieldId) {
    const el = formRef.current?.querySelector<HTMLInputElement>('#' + id);
    if (!el) return true;
    const ok = el.checkValidity() && el.value.trim() !== '';
    setInvalid((prev) => ({ ...prev, [id]: !ok }));
    return ok;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    let firstBad: HTMLInputElement | null = null;
    for (const f of FIELDS) {
      if (!check(f.id) && !firstBad) firstBad = formRef.current?.querySelector<HTMLInputElement>('#' + f.id) ?? null;
    }
    if (firstBad) {
      firstBad.focus();
      return;
    }
    // a short "preparing" moment, then start the download
    const go = () => {
      const a = document.createElement('a');
      a.href = PDF;
      a.download = 'CPG-cyber-dictionary.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setSending(false);
      setDone(true);
    };
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      go();
      return;
    }
    setSending(true);
    window.setTimeout(go, 600);
  }

  return (
    <>
      <button className="btn btn--marker" type="button" aria-haspopup="dialog" onClick={open}>
        Download PDF
      </button>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby="dl-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="sheet__card">
          <form method="dialog">
            <button className="icon-btn sheet__close" aria-label="Close">
              <CloseIcon />
            </button>
          </form>

          <h2 className="sheet__title" id="dl-title">
            Download a Cyber dictionary
          </h2>

          {!done ? (
            <form ref={formRef} className="dl-form" noValidate onSubmit={onSubmit}>
              <p className="sheet__text">
                All we need is your contact details so we can keep you up to date with revisions.
              </p>
              {FIELDS.map((f) => (
                <div key={f.id} className="field">
                  <label htmlFor={f.id}>
                    {f.label} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={f.id}
                    name={f.id.replace('dl-', '')}
                    type={f.type}
                    autoComplete={f.auto}
                    required
                    aria-describedby={`${f.id}-err`}
                    aria-invalid={invalid[f.id] === undefined ? undefined : invalid[f.id]}
                    onInput={() => submitted && check(f.id)}
                  />
                  <p className="field__error" id={`${f.id}-err`} hidden={!invalid[f.id]}>
                    {f.error}
                  </p>
                </div>
              ))}
              <button
                className={`btn btn--primary btn--block${sending ? ' is-loading' : ''}`}
                type="submit"
                aria-busy={sending || undefined}
                disabled={sending}
              >
                Submit
              </button>
              <p className="sheet__small">
                We&rsquo;ll use your details as our <Link href="/privacy-policy/">Privacy Policy</Link> explains.
              </p>
            </form>
          ) : (
            <div className="dl-done" role="status">
              <span className="done-tick" aria-hidden="true" />
              <p className="sheet__text sheet__text--lead">Your download should have started.</p>
              <p className="sheet__text">If it isn&rsquo;t downloading, click the button here.</p>
              <a className="btn btn--primary sheet__btn" href={PDF} download="CPG-cyber-dictionary.pdf">
                Download PDF
              </a>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
