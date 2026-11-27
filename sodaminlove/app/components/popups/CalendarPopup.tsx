'use client';

import { useInvitation } from '../../hooks/useInvitation';
import { buildGoogleCalendarUrl, createIcsDownloadLink } from '@/lib/calendar-helper';

export default function CalendarPopup() {
  const invitation = useInvitation();
  const { copy } = invitation;

  const googleCalendarUrl = buildGoogleCalendarUrl(invitation);

  return (
    <div className="mb-6">
      <h2 id="modal-title" className="mb-4 text-center text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
        {copy.popup.calendarTitle}
      </h2>

      {/* Event details */}
      <div className="flex flex-col items-center justify-center py-8">
        <p className="text-sm text-[var(--royal)]">
          {invitation.date} • {invitation.time}
        </p>
        <p className="mt-2 text-xs text-[var(--navy)]">{invitation.venue}</p>
      </div>

      {/* Three buttons */}
      <div className="flex flex-col gap-3 w-full px-4">
        {/* Google Calendar button */}
        <button
          onClick={() => window.open(googleCalendarUrl, '_blank', 'noopener,noreferrer')}
          className="w-full py-3 px-4 rounded-lg bg-[var(--royal)] text-white text-center font-[Poppins] hover:bg-[var(--navy)] transition-colors"
        >
          {copy.popup.googleCalendar}
        </button>

        {/* Apple Calendar button */}
        <button
          onClick={() => {
            createIcsDownloadLink(invitation);
          }}
          className="w-full py-3 px-4 rounded-lg bg-[var(--navy)] text-white text-center font-[Poppins] hover:bg-[var(--royal)] transition-colors"
        >
          {copy.popup.appleCalendar}
        </button>

        {/* Other Calendar button */}
        <button
          onClick={() => {
            createIcsDownloadLink(invitation);
          }}
          className="w-full py-3 px-4 rounded-lg bg-[var(--ice)] text-[var(--navy)] text-center font-[Poppins] hover:bg-[var(--champagne)] transition-colors"
        >
          {copy.popup.otherCalendar}
        </button>
      </div>
    </div>
  );
}
