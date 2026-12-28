'use client';

/* A picture that opens larger in a pop-up. The dark backdrop, the x and Esc all close it. */

import { useRef } from 'react';
import { CloseIcon, InfoIcon } from './icons';

interface Props {
  src: string;
  alt: string;
  w: number;
  h: number;
  label: string;
  className: string;
  /** shown above the small picture */
  children?: React.ReactNode;
}

export default function EnlargeImage({ src, alt, w, h, label, className, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  /* to the far side of the picture; pressed again there, back to the start */
  function scrollAcross() {
    const el = scroller.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: el.scrollLeft < end / 2 ? end : 0 });
  }

  return (
    <>
      <button type="button" className={className} aria-label={`Enlarge picture: ${label}`} onClick={() => dialog.current?.showModal()}>
        {children}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={w} height={h} loading="lazy" />
      </button>

      <dialog
        ref={dialog}
        className="shot"
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="shot__card" style={{ '--w': w, '--h': h } as React.CSSProperties}>
          <form method="dialog">
            <button className="icon-btn shot__close" aria-label="Close">
              <CloseIcon />
            </button>
          </form>
          <div ref={scroller} className="shot__scroll">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} width={w} height={h} loading="lazy" />
          </div>
          {/* phones only: there the picture is wider than the screen */}
          <button type="button" className="shot__hint" onClick={scrollAcross}>
            <InfoIcon />
            Swipe or tap here to see the rest
          </button>
        </div>
      </dialog>
    </>
  );
}
