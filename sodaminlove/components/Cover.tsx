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
    <div className="relative h-screen w-full overflow-hidden">
      {/* Left Panel */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy to-royal transition-transform duration-[1200ms] ease-in-out"
        style={{
          transform: state === 'closed' ? 'translateX(0)' : state === 'opening' ? 'translateX(-50%)' : 'translateX(-100%)',
        }}
      >
        {/* Scallop Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="scallop-left" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 0 C80 20 90 50 70 70 C40 90 10 80 0 50 C-10 20 0 -10 50 0 Z" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#scallop-left)" />
          </svg>
        </div>
      </div>

      {/* Right Panel */}
      <div
        className="absolute inset-0 bg-gradient-to-l from-royal to-navy transition-transform duration-[1200ms] ease-in-out"
        style={{
          transform: state === 'closed' ? 'translateX(0)' : state === 'opening' ? 'translateX(50%)' : 'translateX(100%)',
        }}
      >
        {/* Scallop Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="scallop-right" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 0 C80 20 90 50 70 70 C40 90 10 80 0 50 C-10 20 0 -10 50 0 Z" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#scallop-right)" />
          </svg>
        </div>
      </div>

      {/* Pearl Seal Button */}
      <button
        onClick={handleTap}
        disabled={state !== 'closed'}
        className="absolute inset-0 flex items-center justify-center z-10"
        aria-label={dummyInvitation.copy.openInvitation}
      >
        <div
          className="relative w-24 h-24 rounded-full bg-gradient-to-br from-pearl to-ice shadow-[0_0_30px_rgba(247,250,253,0.5)] flex items-center justify-center transition-transform duration-300 animate-pulse-soft"
          style={{
            boxShadow: '0 0 30px rgba(247, 250, 253, 0.5), 0 0 60px rgba(214, 235, 251, 0.3)',
          }}
        >
          {/* Inner pearl glow */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-ice to-silver opacity-80" />
          
          {/* Initials in Great Vibes font */}
          <h1 
            className="relative text-4xl font-[Great_Vibes] text-navy font-bold tracking-wider"
            style={{ fontFamily: 'Great Vibes, serif' }}
          >
            {dummyInvitation.sealInitials}
          </h1>
        </div>
      </button>

      {/* Tap Text */}
      <p className="absolute bottom-8 left-0 right-0 text-center text-silver text-sm animate-pulse">
        {dummyInvitation.copy.coverPrompt}
      </p>

    </div>
  );
}
