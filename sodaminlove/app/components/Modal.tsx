'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { dummyInvitation } from '@/data/invitation';

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { copy } = dummyInvitation;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current
      ?.querySelector<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled])')
      ?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!first || !last) {
          e.preventDefault();
        } else if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with blur and dark overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[6px]"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />

      {/* Modal card with fade/scale animation */}
      <div
        ref={dialogRef}
        className="relative z-10 mx-4 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[380px] overflow-x-hidden overflow-y-auto rounded-2xl bg-[var(--pearl)] p-6 shadow-xl transition-all duration-300 ease-out"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full bg-[var(--navy)] p-1.5 text-[var(--pearl)] ring-2 ring-[var(--rose)] ring-offset-2 ring-offset-[var(--pearl)] transition-colors hover:bg-[var(--royal)]"
          aria-label={copy.popup.close}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-4 w-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content */}
        <div className="text-center">{children}</div>
      </div>
    </div>
  );
}
