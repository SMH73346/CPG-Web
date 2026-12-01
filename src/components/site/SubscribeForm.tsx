'use client';

/* Footer newsletter form. Like the original preview, it doesn't send anything yet.
   Feedback only: a shake if the email isn't valid, a short spinner, then a tick. */

import { useRef, useState } from 'react';

type State = 'idle' | 'invalid' | 'sending' | 'done';

export default function SubscribeForm() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<State>('idle');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = inputRef.current;
    if (!input) return;
    if (!input.value.trim() || !input.checkValidity()) {
      setState('idle');
      requestAnimationFrame(() => setState('invalid'));
      input.focus();
      return;
    }
    setState('sending');
    window.setTimeout(() => {
      input.value = '';
      setState('done');
      window.setTimeout(() => setState('idle'), 2600);
    }, 600);
  }

  return (
    <form className={`sub-form sub-form--${state}`} noValidate onSubmit={onSubmit}>
      <label htmlFor="sub-email" className="visually-hidden">
        Email address
      </label>
      <input
        ref={inputRef}
        id="sub-email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        aria-invalid={state === 'invalid' || undefined}
        onInput={() => state === 'invalid' && setState('idle')}
      />
      <button
        className={`btn btn--marker btn--sm${state === 'sending' ? ' is-loading' : ''}${state === 'done' ? ' is-done' : ''}`}
        type="submit"
        aria-busy={state === 'sending' || undefined}
      >
        Subscribe
      </button>
      <span className="visually-hidden" role="status">
        {state === 'done' ? 'Thanks, you’re subscribed.' : state === 'invalid' ? 'Please enter a valid email address.' : ''}
      </span>
    </form>
  );
}
