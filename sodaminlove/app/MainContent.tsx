'use client'

import React from 'react'
import { dummyInvitation, EVENT_DATE } from '@/data/invitation'

const { copy } = dummyInvitation

// SVG Icons as components
const ScallopDivider = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10,20 C50,5 90,5 130,20 C170,35 190,25 195,15 C200,5 180,5 140,20 C100,35 60,25 55,15 C50,5 30,5 10,20 Z"
      fill="var(--champagne)"
      opacity="0.6"
    />
  </svg>
)

const PearlDot = ({ size }: { size?: number }) => (
  <div
    className="rounded-full bg-pearl shadow-[0_0_8px_var(--champagne)]"
    style={{ width: size, height: size }}
  />
)

const Sparkle = ({ left, top }: { left: string; top: string }) => (
  <div
    className="absolute rounded-full bg-sky shadow-[0_0_6px_var(--champagne)] animate-twinkle"
    style={{ left, top }}
  />
)

const sparklePositions = [
  ['8%', '17%'],
  ['19%', '38%'],
  ['31%', '12%'],
  ['42%', '29%'],
  ['53%', '9%'],
  ['64%', '36%'],
  ['74%', '18%'],
  ['86%', '32%'],
  ['13%', '71%'],
  ['37%', '82%'],
  ['68%', '76%'],
  ['91%', '64%'],
] as const

// Section divider with scallop motif
const SectionDivider = () => (
  <div className="relative my-8">
    <ScallopDivider className="w-full max-w-md mx-auto opacity-60" />
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-2">
      {[...Array(5)].map((_, i) => (
        <PearlDot key={i} size={8} />
      ))}
    </div>
  </div>
)

// Hero Section
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-navy to-royal text-pearl">
      {/* Background image with blur and dark overlay */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src={dummyInvitation.heroImage}
          alt=""
          className="w-full h-full object-cover blur-xl scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none'
          }}
        />
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-navy/80 to-royal/90" />

      {/* Twinkling sparkles */}
      {sparklePositions.map(([left, top], i) => (
        <Sparkle
          key={i}
          left={left}
          top={top}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-xl">
        {/* Arabic greeting */}
        <h1 className="text-3xl md:text-4xl font-cormorant mb-4 leading-relaxed opacity-90">
          {dummyInvitation.arabicGreeting}
        </h1>

        {/* Title */}
        <h2 className="text-5xl md:text-6xl font-great-vibes mb-4 bg-gradient-to-r from-sky via-ice to-champagne bg-clip-text text-transparent">
          {dummyInvitation.title}
        </h2>

        {/* Names */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-4xl md:text-5xl font-great-vibes text-pearl drop-shadow-lg">
            {dummyInvitation.groom}
          </span>
          <span className="text-4xl md:text-5xl font-great-vibes text-champagne drop-shadow-lg">{copy.ampersand}</span>
          <span className="text-4xl md:text-5xl font-great-vibes text-pearl drop-shadow-lg">
            {dummyInvitation.bride}
          </span>
        </div>

        {/* Date */}
        <p className="text-xl md:text-2xl font-cormorant mb-4 opacity-90">
          {dummyInvitation.day}, {dummyInvitation.date}
        </p>

        {/* Verse */}
        <p className="text-base md:text-lg font-poppins italic opacity-85 leading-relaxed max-w-md mx-auto">
          {dummyInvitation.verseMalay}
        </p>
      </div>
    </section>
  )
}

// Doa / Verse Section
const DoaSection = () => (
  <section className="py-16 px-6 bg-gradient-to-b from-pearl to-ice">
    <div className="max-w-xl mx-auto">
      <SectionDivider />
      <h3 className="text-3xl font-cormorant text-center mb-8 text-navy">
      {copy.sections.prayerTitle}
      </h3>
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-silver/50">
        <p className="text-xl md:text-2xl font-great-vibes text-center text-navy leading-relaxed mb-6">
          {dummyInvitation.verseMalay}
        </p>
        <div className="flex justify-center gap-4">
          {[...Array(3)].map((_, i) => (
            <PearlDot key={i} size={12} />
          ))}
        </div>
      </div>
    </div>
  </section>
)

// Couple + Parents Section
const CoupleSection = () => (
  <section className="py-16 px-6 bg-gradient-to-b from-ice to-sky text-navy">
    <div className="max-w-xl mx-auto text-center">
      <SectionDivider />
      <h3 className="text-3xl font-cormorant mb-8">
        {copy.sections.coupleTitle}
      </h3>

      {/* Couple names */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-silver/50 w-full">
          <p className="text-sm uppercase tracking-wider text-silver mb-2">{copy.sections.groomRole}</p>
          <h4 className="text-3xl font-great-vibes text-navy">{dummyInvitation.groom}</h4>
        </div>
        <span className="text-5xl font-great-vibes text-champagne">{copy.ampersand}</span>
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-silver/50 w-full">
          <p className="text-sm uppercase tracking-wider text-silver mb-2">{copy.sections.brideRole}</p>
          <h4 className="text-3xl font-great-vibes text-navy">{dummyInvitation.bride}</h4>
        </div>
      </div>

      {/* Parents */}
      <p className="text-lg font-poppins mb-6 opacity-85">
        {copy.sections.familyIntro}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {dummyInvitation.contacts.map((contact, i) => (
          <div
            key={i}
            className="bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md border border-silver/50 text-center"
          >
            <p className="text-sm uppercase tracking-wider text-silver mb-1">
              {contact.side === copy.contactSides.groom
                ? copy.sections.maleParentRole
                : copy.sections.femaleParentRole}
            </p>
            <h5 className="text-lg font-poppins font-semibold text-navy">
              {contact.name}
            </h5>
          </div>
        ))}
      </div>

      <p className="text-base md:text-lg italic opacity-75">
        {copy.sections.familyInvitation}
      </p>
    </div>
  </section>
)

// Event Details Section
const EventDetails = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-navy to-royal text-pearl">
      <div className="max-w-xl mx-auto">
        <SectionDivider />
        <h3 className="text-3xl font-cormorant text-center mb-8">
          {copy.sections.eventDetailsTitle}
        </h3>

        {/* Date & Time Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-silver/30 mb-6">
          <p className="text-sm uppercase tracking-wider text-sky mb-4">{copy.sections.dateTimeTitle}</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="text-center">
              <p className="text-2xl font-poppins mb-1">{dummyInvitation.day}</p>
              <p className="text-lg opacity-85">{dummyInvitation.date}</p>
            </div>
            <span className="text-3xl font-great-vibes text-champagne">{copy.ampersand}</span>
            <div className="text-center">
              <p className="text-2xl font-poppins mb-1">{dummyInvitation.time.split(' - ')[0]}</p>
              <p className="text-lg opacity-85">- {dummyInvitation.time.split(' - ')[1]}</p>
            </div>
          </div>
        </div>

        {/* Venue Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-silver/30">
          <p className="text-sm uppercase tracking-wider text-sky mb-4">{copy.sections.locationTitle}</p>
          <h4 className="text-2xl font-great-vibes mb-3 text-pearl">
            {dummyInvitation.venue}
          </h4>
          <p className="text-base md:text-lg leading-relaxed opacity-90">
            {dummyInvitation.address}
          </p>
        </div>
      </div>
    </section>
  )
}

// Countdown Section (Client Component)
const Countdown = () => {
  const [timeLeft, setTimeLeft] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now()
      const diff = EVENT_DATE - now

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-12 px-6 bg-gradient-to-b from-royal to-navy text-pearl">
      <div className="max-w-xl mx-auto text-center">
        <h3 className="text-2xl font-cormorant mb-8 opacity-90">
          {copy.sections.countdownTitle}
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: copy.sections.countdownUnits[0], value: timeLeft.days },
            { label: copy.sections.countdownUnits[1], value: timeLeft.hours },
            { label: copy.sections.countdownUnits[2], value: timeLeft.minutes },
            { label: copy.sections.countdownUnits[3], value: timeLeft.seconds },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-2 sm:p-4 shadow-lg border border-silver/30"
            >
              <p className="whitespace-nowrap text-2xl sm:text-4xl font-great-vibes text-champagne mb-2">
                {item.value.toString().padStart(2, '0')}
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-wider text-silver">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Program Timeline Section
const ProgramTimeline = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-pearl to-ice text-navy">
      <div className="max-w-xl mx-auto">
        <SectionDivider />
        <h3 className="text-3xl font-cormorant text-center mb-8">
          {copy.sections.programTitle}
        </h3>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-sky to-navy opacity-40" />

          {/* Timeline items */}
          {dummyInvitation.program.map((item, i) => (
            <div
              key={i}
              className="relative flex items-center justify-between mb-8 md:mb-12"
            >
              {/* Time dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-champagne shadow-[0_0_8px_var(--champagne)] z-10" />

              {/* Content */}
              <div className="hidden flex-1 text-right pr-6 md:block md:flex-none">
                <p className="text-xl font-great-vibes text-navy mb-1">{item.time}</p>
                <p className="text-base opacity-85">{item.activity}</p>
              </div>

              {/* Center dot (hidden on mobile) */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-champagne shadow-[0_0_8px_var(--champagne)] z-10" />

              {/* Content */}
              <div className="flex-1 md:flex-none pl-6">
                <p className="text-xl font-great-vibes text-navy mb-1">{item.time}</p>
                <p className="text-base opacity-85">{item.activity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Gallery Section
const Gallery = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-sky to-ice text-navy">
      <div className="max-w-xl mx-auto">
        <SectionDivider />
        <h3 className="text-3xl font-cormorant text-center mb-8">
          {copy.sections.galleryTitle}
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {dummyInvitation.gallery.map((src, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl shadow-lg border border-silver/50 aspect-square"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-navy to-royal"
              />
              <img
                src={src}
                alt={`${copy.sections.galleryAltPrefix} ${i + 1}`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
              {/* Gradient fallback */}
              <div className="absolute inset-0 bg-gradient-to-br from-navy/80 to-royal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Closing Section
const ClosingSection = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-navy to-royal text-pearl">
      <div className="max-w-xl mx-auto text-center">
        <SectionDivider />
        <h3 className="text-2xl font-cormorant mb-8 opacity-90">
          {copy.sections.closingTitle}
        </h3>

        <p className="text-lg md:text-xl font-poppins leading-relaxed mb-6 opacity-85">
          {copy.sections.closingMessage}
        </p>

        {/* Seal */}
        <div className="relative inline-block mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-champagne to-sky shadow-[0_0_20px_var(--champagne)] flex items-center justify-center animate-pulse-soft">
            <span className="text-3xl font-great-vibes text-navy">
              {dummyInvitation.sealInitials}
            </span>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-champagne/20 blur-xl" />
        </div>

        <p className="text-sm uppercase tracking-wider text-silver opacity-75">
          {copy.sections.footerMessage}
        </p>
      </div>
    </section>
  )
}

// MainContent Component
export default function MainContent() {
  return (
    <main className="mx-auto min-h-screen max-w-[480px] bg-gradient-to-b from-pearl to-navy shadow-xl">
      {/* Hero */}
      <Hero />

      {/* Doa / Verse */}
      <DoaSection />

      {/* Couple + Parents */}
      <CoupleSection />

      {/* Event Details */}
      <EventDetails />

      {/* Countdown */}
      <Countdown />

      {/* Program Timeline */}
      <ProgramTimeline />

      {/* Gallery */}
      <Gallery />

      {/* Closing */}
      <ClosingSection />

      {/* Bottom padding for nav */}
      <div className="invitation-bottom-spacer h-[90px]" />
    </main>
  )
}
