'use client';

import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { getLenis } from '@/components/motion/lenis-store';

const CLOSE_MS = 250;

type Props = { children: ReactNode; closeLabel: string; labelledBy: string };

export function ProjectModal({ children, closeLabel, labelledBy }: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | undefined>(undefined);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !dialog.contains(active)) openerRef.current = active;
    if (!dialog.open) dialog.showModal();
    getLenis()?.stop();

    return () => {
      window.clearTimeout(closeTimerRef.current);
      getLenis()?.start();
      openerRef.current?.focus({ preventScroll: true });
    };
  }, []);

  const requestClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimerRef.current = window.setTimeout(() => router.back(), reduced ? 0 : CLOSE_MS);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      data-closing={closing || undefined}
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        // Fechamento forçado pelo navegador (ex.: Esc repetido): mantém a URL coerente.
        if (!closingRef.current) {
          closingRef.current = true;
          router.back();
        }
      }}
      className="project-modal"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-20 pt-6 md:px-10">
        <div className="sticky top-4 z-10 mb-6 flex justify-end">
          <button
            type="button"
            onClick={requestClose}
            className="flex items-center gap-2 rounded-full border border-fg-faint bg-bg px-4 py-2 font-label text-sm uppercase transition-transform duration-120 ease-out hover:border-primary active:scale-95"
          >
            <X className="size-4" aria-hidden />
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
