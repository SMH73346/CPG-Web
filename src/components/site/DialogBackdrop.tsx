'use client';

/* Native <dialog class="sheet"> pop-ups (team members, products, services):
   a click on the dark backdrop closes them, and links marked data-close
   (e.g. "Book a free consultation") close the pop-up first. */

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function openDialog(id: string) {
  const d = document.getElementById(id) as HTMLDialogElement | null;
  if (d && typeof d.showModal === 'function' && !d.open) d.showModal();
}

export default function DialogBackdrop() {
  const pathname = usePathname();

  useEffect(() => {
    const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog.sheet'));
    const handler = (e: MouseEvent) => {
      const d = e.currentTarget as HTMLDialogElement;
      const t = e.target as Element;
      if (t === d) d.close();
      if (t.closest?.('[data-close]')) d.close();
    };
    dialogs.forEach((d) => d.addEventListener('click', handler));
    return () => dialogs.forEach((d) => d.removeEventListener('click', handler));
  }, [pathname]);

  return null;
}
