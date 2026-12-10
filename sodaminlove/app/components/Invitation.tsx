'use client';

import { useCallback, useRef, useState } from 'react';
import Cover from '../../components/Cover';
import MusicPlayer from '../../components/MusicPlayer';
import MainContent from '../MainContent';
import BottomNav, { type PopupId } from './BottomNav';
import Modal from './Modal';
import ContactPopup from './popups/ContactPopup';
import CalendarPopup from './popups/CalendarPopup';
import RsvpPopup from './popups/RsvpPopup';
import LocationPopup from './popups/LocationPopup';
import { useAutoScroll } from '../hooks/useAutoScroll';

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const [activePopup, setActivePopup] = useState<PopupId | null>(null);
  const [autoScrollDelay, setAutoScrollDelay] = useState(2000);
  const startMusicRef = useRef<() => void>(() => {});
  const registerStartMusic = useCallback((start: () => void) => {
    startMusicRef.current = start;
  }, []);
  const scrollContainerRef = useAutoScroll(opened && activePopup === null, autoScrollDelay);
  const closePopup = useCallback(() => {
    setActivePopup(null);
    setAutoScrollDelay(4000);
  }, []);

  return (
    <>
      <div
        ref={scrollContainerRef}
        className={`h-dvh overscroll-contain ${
          activePopup ? 'overflow-hidden' : 'overflow-y-auto'
        }`}
      >
        {opened ? (
          <>
            <MainContent
              onRsvp={() => setActivePopup('rsvp')}
              onCalendar={() => setActivePopup('calendar')}
            />
            <BottomNav onNavigate={setActivePopup} activePopup={activePopup} />
          </>
        ) : (
          <Cover onTap={() => startMusicRef.current()} onOpen={() => setOpened(true)} />
        )}
      </div>

      <MusicPlayer onStartAvailable={registerStartMusic} />

      {activePopup && (
        <Modal onClose={closePopup}>
          {activePopup === 'contact' && <ContactPopup />}
          {activePopup === 'calendar' && <CalendarPopup />}
          {activePopup === 'rsvp' && <RsvpPopup onClose={closePopup} />}
          {activePopup === 'location' && <LocationPopup />}
        </Modal>
      )}
    </>
  );
}
