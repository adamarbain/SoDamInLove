'use client';

import { useInvitation } from '../../hooks/useInvitation';

export default function ContactPopup() {
  const { contacts, copy } = useInvitation();

  return (
    <div className="mb-6">
      <h2 id="modal-title" className="mb-4 text-center text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
        {copy.popup.contactTitle}
      </h2>

      <div className="space-y-3">
        {contacts.map((contact) => (
          <div
            key={`${contact.name}-${contact.phone}`}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-[var(--ice)] p-4 text-center shadow-sm"
          >
            <div className="min-w-0">
              <p className="font-medium leading-snug text-[var(--navy)]">{contact.name}</p>
              <p className="mt-1 text-xs text-[var(--royal)]">{contact.side}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={`tel:${contact.phone}`}
                aria-label={`${copy.popup.phoneAction}: ${contact.name} (${contact.phone})`}
                title={copy.popup.phoneAction}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--navy)] text-[var(--pearl)] transition-colors hover:bg-[var(--royal)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-2.1a2.25 2.25 0 00-1.913-2.225l-4.423-.632a2.25 2.25 0 00-2.276.99l-.97 1.455a16.5 16.5 0 01-7.406-7.406l1.455-.97a2.25 2.25 0 00.99-2.276l-.632-4.423A2.25 2.25 0 006.35 2.25h-2.1A2.25 2.25 0 002 4.5v2.25"
                  />
                </svg>
                <span className="sr-only">{contact.phone}</span>
              </a>

              <a
                href={`https://wa.me/${contact.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.popup.whatsappAction}: ${contact.name}`}
                title={copy.popup.whatsappAction}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white transition-colors hover:bg-[#1da851]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.25a9.75 9.75 0 00-8.3 14.87L2.5 21.5l4.52-1.18A9.75 9.75 0 1012 2.25Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.25 7.25c.2-.45.42-.46.66-.47h.56c.18 0 .42.07.64.55l.82 1.95c.1.24.08.45-.06.65l-.57.72c-.16.19-.12.37 0 .56.37.62.93 1.23 1.57 1.72.7.54 1.29.81 1.7.99.21.09.39.07.54-.11l.78-.93c.19-.23.38-.26.64-.15l1.83.86c.27.13.44.2.5.34.06.14.06.79-.19 1.53-.25.74-1.46 1.35-2.02 1.4-.56.05-1.09.25-3.66-.82-3.1-1.28-5.06-4.47-5.22-4.68-.16-.21-1.26-1.68-1.26-3.21 0-1.53.8-2.27 1.08-2.58Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="sr-only">{copy.popup.whatsappAction}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
