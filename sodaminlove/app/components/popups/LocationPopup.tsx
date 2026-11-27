'use client';

import { useInvitation } from '../../hooks/useInvitation';

export default function LocationPopup() {
  const { venue, address, copy } = useInvitation();

  return (
    <div className="mb-6">
      <h2 id="modal-title" className="mb-4 text-center text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
        {copy.popup.locationTitle}
      </h2>

      <div className="mb-6 rounded-xl bg-[var(--ice)] p-4 shadow-sm">
        <p className="text-center text-lg text-[var(--navy)]">{venue}</p>
        <p className="mt-2 text-center text-sm text-[var(--royal)]">{address}</p>
      </div>

      <div className="space-y-3">
        {/* Google Maps button */}
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue + ' ' + address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--navy)] py-3.5 text-sm text-[var(--pearl)] hover:bg-[var(--royal)] transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <span>{copy.popup.googleMaps}</span>
        </a>

        {/* Waze button */}
        <a
          href={`https://waze.com/ul?q=${encodeURIComponent(venue + ' ' + address)}&navigate=yes`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--navy)] py-3.5 text-sm text-[var(--pearl)] hover:bg-[var(--royal)] transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 17.25v1.502a6.001 6.001 0 01-1.293-.78l-4.5-4.5A6.001 6.001 0 013.793 12H1.5m17.943 0L19.5 17.25a6.001 6.001 0 01-1.293-.78l-4.5-4.5A6.001 6.001 0 0119.5 12m0 0H15m0 0a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>{copy.popup.waze}</span>
        </a>
      </div>
    </div>
  );
}
