'use client';

import React, { useState } from 'react';
import { dummyInvitation } from '@/data/invitation';

type PanelState = 'closed' | 'opening' | 'open';

interface CoverProps {
  onTap: () => void;
  onOpen: () => void;
}

export default function Cover({ onTap, onOpen }: CoverProps) {
  const [state, setState] = useState<PanelState>('closed');

  const handleTap = () => {
    if (state !== 'closed') return;

    onTap();
    setState('opening');
    setTimeout(() => {
      setState('open');
      onOpen();
    }, 1200);
  };

  return (
    <div className="cover-stage flex min-h-dvh w-full justify-center overflow-hidden">
      <div className="cover-book relative min-h-dvh w-full max-w-[480px] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(213,142,155,0.14),transparent_55%)]" />
        <div className="absolute inset-x-10 top-12 z-20 text-center text-[var(--royal)]">
          <p className="font-cormorant text-xs uppercase tracking-[0.32em]">Dengan penuh kesyukuran</p>
          <p className="mt-4 font-great-vibes text-4xl text-[var(--rose-deep)]">{dummyInvitation.title}</p>
          <p className="mt-2 font-cormorant text-lg">
            {dummyInvitation.bride} <span className="text-[var(--champagne)]">&amp;</span> {dummyInvitation.groom}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="cover-door cover-door-left absolute inset-y-0 left-0 z-10 w-1/2 border-r border-[var(--rose-deep)]/15"
          data-state={state}
        />
        <div
          aria-hidden="true"
          className="cover-door cover-door-right absolute inset-y-0 right-0 z-10 w-1/2 border-l border-[var(--rose-deep)]/15"
          data-state={state}
        />

        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-center">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--champagne)]/70 to-transparent" />
        </div>

        <button
          onClick={handleTap}
          disabled={state !== 'closed'}
          className="absolute inset-0 z-30 flex items-center justify-center"
          aria-label={dummyInvitation.copy.openInvitation}
        >
          <span className="cover-seal relative flex h-28 w-28 items-center justify-center transition-transform duration-300 hover:scale-105">
            <span className="absolute inset-3 rounded-full border border-white/40" />
            <span className="relative font-cormorant text-3xl font-semibold tracking-wide text-[#fffaf6]">
              {dummyInvitation.sealInitials}
            </span>
          </span>
        </button>

        <p className="absolute bottom-12 left-0 right-0 z-30 text-center font-cormorant text-base tracking-wide text-[var(--royal)]">
          {dummyInvitation.copy.coverPrompt}
        </p>
      </div>
    </div>
  );
}
