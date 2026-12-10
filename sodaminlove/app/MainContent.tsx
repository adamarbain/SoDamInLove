'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { dummyInvitation, EVENT_DATE } from '@/data/invitation';

type MainContentProps = {
  onRsvp: () => void;
  onCalendar: () => void;
};

const { copy } = dummyInvitation;
const familyGroups = [
  {
    label: copy.contactSides.groom,
    contacts: dummyInvitation.contacts.filter(
      (contact) => contact.side === copy.contactSides.groom,
    ),
  },
  {
    label: copy.contactSides.bride,
    contacts: dummyInvitation.contacts.filter(
      (contact) => contact.side === copy.contactSides.bride,
    ),
  },
];

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 font-cormorant text-lg font-medium uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

function CalligraphyGreeting() {
  const mask = "url('/images/calligraphy/salam-2.png')";

  return (
    <div
      role="img"
      aria-label={dummyInvitation.arabicGreeting}
      className="mx-auto mb-7 aspect-[4.73/1] w-4/5"
      style={{
        backgroundColor: '#612700',
        maskImage: mask,
        maskPosition: 'center',
        maskRepeat: 'no-repeat',
        maskSize: 'contain',
        WebkitMaskImage: mask,
        WebkitMaskPosition: 'center',
        WebkitMaskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
      }}
    />
  );
}

function InvitationIntro() {
  return (
    <section id="page-invite" className="px-8 pb-12 pt-14 text-center sm:px-12">
      <CalligraphyGreeting />
      <p className="mb-6 font-cormorant text-lg uppercase tracking-[0.16em]">
        {dummyInvitation.title}
      </p>

      <div className="mx-auto max-w-sm space-y-5">
        {familyGroups.map(({ label, contacts }) => (
          <div key={label}>
            <p className="mb-1 text-xs uppercase tracking-[0.16em] text-[#927650]">
              {label}
            </p>
            {contacts.map((contact) => (
              <p key={contact.phone} className="font-cormorant text-lg leading-7">
                {contact.name}
              </p>
            ))}
          </div>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-sm text-sm leading-7">
        {copy.sections.familyInvitation}
      </p>

      <div className="mt-8">
        <h1 className="font-great-vibes text-5xl leading-tight">
          {dummyInvitation.groom}
        </h1>
        <p className="my-1 font-cormorant text-2xl">&amp;</p>
        <p className="font-great-vibes text-5xl leading-tight">
          {dummyInvitation.bride}
        </p>
      </div>
    </section>
  );
}

function EventDetails({ onCalendar }: { onCalendar: () => void }) {
  return (
    <section className="px-8 pb-12 pt-4 text-center sm:px-12">
      <div className="space-y-7">
        <div>
          <SectionHeading>Tempat</SectionHeading>
          <p className="font-cormorant text-xl">{dummyInvitation.venue}</p>
          <p className="mx-auto mt-1 max-w-sm text-sm leading-6">
            {dummyInvitation.address}
          </p>
        </div>
        <div>
          <SectionHeading>Tarikh</SectionHeading>
          <p>
            {dummyInvitation.day}, {dummyInvitation.date}
          </p>
        </div>
        <div>
          <SectionHeading>Waktu</SectionHeading>
          <p>{dummyInvitation.time}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onCalendar}
        className="mt-8 border border-[#612700] px-7 py-3 text-sm tracking-[0.12em] transition-colors hover:bg-[#612700] hover:text-[#fffdf9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#612700]"
      >
        Simpan Tarikh
      </button>
    </section>
  );
}

function ProgramTimeline() {
  return (
    <section id="preview-section-programme" className="px-8 py-12 sm:px-12">
      <div className="text-center">
        <SectionHeading>{copy.sections.programTitle}</SectionHeading>
      </div>
      <ol className="mx-auto max-w-sm border-l border-[#d6c6a9]">
        {dummyInvitation.program.map((item) => (
          <li
            key={`${item.time}-${item.activity}`}
            className="relative grid grid-cols-[6rem_1fr] gap-4 pb-8 pl-6 last:pb-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-[#8f7340]"
            />
            <time className="font-cormorant text-lg leading-6">{item.time}</time>
            <p className="text-sm leading-6">{item.activity}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PrayerSection() {
  return (
    <section className="px-8 py-12 text-center sm:px-12">
      <SectionHeading>{copy.sections.prayerTitle}</SectionHeading>
      <p className="mx-auto max-w-sm text-sm italic leading-7">
        {dummyInvitation.verseMalay}
      </p>
    </section>
  );
}

function Countdown() {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const updateCountdown = () => {
      setRemaining(Math.max(0, EVENT_DATE - Date.now()));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const seconds = Math.floor(remaining / 1000);
  const values = [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ];

  return (
    <section className="px-8 py-12 text-center sm:px-12">
      <SectionHeading>{copy.sections.countdownTitle}</SectionHeading>
      <div className="mx-auto grid max-w-sm grid-cols-4 gap-2">
        {values.map((value, index) => (
          <div key={copy.sections.countdownUnits[index]}>
            <p className="font-cormorant text-4xl leading-none">{value}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.12em]">
              {copy.sections.countdownUnits[index]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function GallerySlide({ src, index }: { src: string; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] w-[82%] shrink-0 snap-center overflow-hidden border border-[#e6dccb] bg-[#eee5d7]">
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#f1e9dd] to-[#e0d1b8]">
          <span className="font-great-vibes text-6xl text-[#8f7340]">
            {dummyInvitation.sealInitials}
          </span>
        </div>
      )}
      {!failed && (
        <Image
          src={src}
          alt={`${copy.sections.galleryAltPrefix} ${index + 1}`}
          fill
          sizes="(max-width: 480px) 82vw, 390px"
          className={`object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Gallery() {
  return (
    <section className="py-12">
      <div className="px-8 text-center sm:px-12">
        <SectionHeading>{copy.sections.galleryTitle}</SectionHeading>
      </div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[9%] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {dummyInvitation.gallery.map((src, index) => (
          <GallerySlide key={src} src={src} index={index} />
        ))}
      </div>
    </section>
  );
}

function AttendanceSection({ onRsvp }: { onRsvp: () => void }) {
  return (
    <section className="px-8 py-12 text-center sm:px-12">
      <SectionHeading>{copy.rsvp.title}</SectionHeading>
      <p className="mx-auto mb-6 max-w-sm text-sm leading-6">
        {copy.rsvp.attendanceLabel}
      </p>
      <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onRsvp}
          className="border border-[#612700] px-3 py-3 text-xs tracking-[0.08em] transition-colors hover:bg-[#612700] hover:text-[#fffdf9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#612700]"
        >
          Sahkan Kehadiran
        </button>
        <button
          type="button"
          onClick={onRsvp}
          className="border border-[#612700] px-3 py-3 text-xs tracking-[0.08em] transition-colors hover:bg-[#612700] hover:text-[#fffdf9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#612700]"
        >
          Tulis Ucapan
        </button>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <footer className="px-8 pb-12 pt-8 text-center sm:px-12">
      <SectionHeading>{copy.sections.closingTitle}</SectionHeading>
      <p className="mx-auto max-w-sm text-sm leading-7">
        {copy.sections.closingMessage}
      </p>
      <div
        aria-label={dummyInvitation.sealInitials}
        className="mx-auto mt-8 grid h-14 w-14 place-items-center rounded-full border border-[#c6a975] font-cormorant text-lg"
      >
        {dummyInvitation.sealInitials}
      </div>
    </footer>
  );
}

export default function MainContent({ onRsvp, onCalendar }: MainContentProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#f8f3ea]"
      >
        <div
          className="absolute inset-y-0 left-1/2 w-full max-w-[480px] -translate-x-1/2 bg-[#f8f3ea]"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(255, 253, 249, 0.42) 0%, rgba(255, 253, 249, 0.82) 20%, rgba(255, 253, 249, 0.82) 80%, rgba(255, 253, 249, 0.42) 100%), url("https://jemputan.me/images/upload/staticbg/1793177690_MIN043_StaticBG.png")',
            backgroundPosition: 'center top',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '100% 100%, 100% 100%',
          }}
        />
      </div>
      <main
        id="invitation-content"
        className="invitation-main relative z-10 mx-auto min-h-full max-w-[480px] text-[#612700]"
        style={{
          paddingBottom: 'calc(48px + env(safe-area-inset-bottom))',
        }}
      >
        <InvitationIntro />
        <EventDetails onCalendar={onCalendar} />
        <ProgramTimeline />
        <PrayerSection />
        <Countdown />
        <Gallery />
        <AttendanceSection onRsvp={onRsvp} />
        <ClosingSection />
      </main>
    </>
  );
}
