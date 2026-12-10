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
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(197,163,109,0.12),transparent_55%)]" />
        <div
          aria-hidden="true"
          className="cover-door cover-door-left absolute inset-y-0 left-0 z-10 w-1/2 border-r border-[var(--champagne)]/50"
          data-state={state}
        />
        <div
          aria-hidden="true"
          className="cover-door cover-door-right absolute inset-y-0 right-0 z-10 w-1/2 border-l border-[var(--champagne)]/50"
          data-state={state}
        />

        <button
          onClick={handleTap}
          disabled={state !== 'closed'}
          className="absolute inset-0 z-30 flex items-center justify-center"
          aria-label={dummyInvitation.copy.openInvitation}
        >
          <span className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#d8c8ae]/80 bg-[radial-gradient(circle_at_34%_28%,#fff_0%,#fffdf9_58%,#e9e3da_100%)] px-3 font-great-vibes text-3xl leading-tight text-[var(--cover-ink)] shadow-[0_5px_12px_rgba(74,56,40,0.2)] ring-4 ring-white transition-transform duration-300 hover:scale-105">
            <span aria-hidden="true" className="absolute inset-3 rounded-full border border-[#d8c8ae]/55" />
            <span>{dummyInvitation.sealInitials}</span>
          </span>
        </button>
      </div>
    </div>
  );
}
