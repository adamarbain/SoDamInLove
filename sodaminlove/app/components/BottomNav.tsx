'use client';

import { dummyInvitation } from '@/data/invitation';

export type PopupId = 'contact' | 'calendar' | 'rsvp' | 'location';

interface BottomNavProps {
  onNavigate: (popup: PopupId) => void;
  activePopup: PopupId | null;
}

function NavigationIcon({ id }: { id: PopupId }) {
  const sharedProps = {
    className: 'h-5 w-5',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.7,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  };

  if (id === 'contact') {
    return (
      <svg {...sharedProps}>
        <path d="M5 4.5 8.2 4l2 4.4-2 1.7a15 15 0 0 0 5.7 5.7l1.7-2 4.4 2-.5 3.2a2 2 0 0 1-2 1.7A14.5 14.5 0 0 1 3.3 6.5 2 2 0 0 1 5 4.5Z" />
      </svg>
    );
  }
  if (id === 'calendar') {
    return (
      <svg {...sharedProps}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 13h2m4 0h2m-8 4h2m4 0h2" />
      </svg>
    );
  }
  if (id === 'rsvp') {
    return (
      <svg {...sharedProps}>
        <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.5 8.5 0 0 1-3.5-.8L4 20l1.3-3.3A7.2 7.2 0 0 1 4 12c0-4.1 3.6-7.5 8-7.5s8 3.1 8 7Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </svg>
    );
  }
  return (
    <svg {...sharedProps}>
      <path d="M19 10.2c0 5.1-7 10.3-7 10.3S5 15.3 5 10.2a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

export default function BottomNav({ onNavigate, activePopup }: BottomNavProps) {
  const navItems = [
    { id: 'contact', label: dummyInvitation.copy.navigation.contact },
    { id: 'calendar', label: dummyInvitation.copy.navigation.calendar },
    { id: 'rsvp', label: dummyInvitation.copy.navigation.rsvp },
    { id: 'location', label: dummyInvitation.copy.navigation.location },
  ] as const;

  return (
    <nav className="invitation-navigation fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] border-t border-[var(--silver)] bg-[var(--navy)]/80 backdrop-blur-md">
      <div className="invitation-navigation-items flex h-[70px] items-center justify-around px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`invitation-navigation-button flex flex-col items-center gap-1 transition-colors hover:text-[var(--champagne)] ${
              activePopup === item.id ? 'text-[var(--champagne)]' : 'text-[var(--silver)]'
            }`}
            aria-label={item.label}
            aria-haspopup="dialog"
            aria-expanded={activePopup === item.id}
          >
            <NavigationIcon id={item.id} />
            <span className="invitation-navigation-label text-xs">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
