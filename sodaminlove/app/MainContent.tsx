'use client'

import React from 'react'
import Image from 'next/image'
import { dummyInvitation, EVENT_DATE } from '@/data/invitation'

const { copy } = dummyInvitation

// SVG Icons as components
const ScallopDivider = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 20h70m44 0h70" stroke="var(--champagne)" strokeWidth="1.2" />
    <path d="m100 7 11 13-11 13-11-13L100 7Z" stroke="var(--champagne)" strokeWidth="1.2" />
    <circle cx="78" cy="20" r="2" fill="var(--champagne)" />
    <circle cx="122" cy="20" r="2" fill="var(--champagne)" />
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

const BotanicalArtwork = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 480 150"
    className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 w-full opacity-75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g stroke="var(--sage)" strokeWidth="1.5">
      <path d="M-8 150C38 130 44 96 76 72c18-14 30-22 38-42M30 150c32-20 45-43 50-67M488 150c-46-20-52-54-84-78-18-14-30-22-38-42M450 150c-32-20-45-43-50-67M135 150c18-20 30-34 40-68m170 68c-18-20-30-34-40-68" />
    </g>
    <g fill="var(--sage)" opacity=".72">
      <ellipse cx="46" cy="111" rx="8" ry="17" transform="rotate(-48 46 111)" />
      <ellipse cx="73" cy="87" rx="7" ry="15" transform="rotate(42 73 87)" />
      <ellipse cx="103" cy="56" rx="7" ry="15" transform="rotate(-42 103 56)" />
      <ellipse cx="435" cy="111" rx="8" ry="17" transform="rotate(48 435 111)" />
      <ellipse cx="407" cy="87" rx="7" ry="15" transform="rotate(-42 407 87)" />
      <ellipse cx="377" cy="56" rx="7" ry="15" transform="rotate(42 377 56)" />
      <ellipse cx="166" cy="105" rx="6" ry="14" transform="rotate(-45 166 105)" />
      <ellipse cx="314" cy="105" rx="6" ry="14" transform="rotate(45 314 105)" />
    </g>
    <g fill="#e5b0b0">
      <g transform="translate(64 121)">
        <ellipse cy="-10" rx="7" ry="11" /><ellipse cx="9" cy="-3" rx="7" ry="11" transform="rotate(72 9 -3)" />
        <ellipse cx="6" cy="8" rx="7" ry="11" transform="rotate(144 6 8)" /><ellipse cx="-6" cy="8" rx="7" ry="11" transform="rotate(216 -6 8)" />
        <ellipse cx="-9" cy="-3" rx="7" ry="11" transform="rotate(288 -9 -3)" />
      </g>
      <g transform="translate(416 121) scale(.8)">
        <ellipse cy="-10" rx="7" ry="11" /><ellipse cx="9" cy="-3" rx="7" ry="11" transform="rotate(72 9 -3)" />
        <ellipse cx="6" cy="8" rx="7" ry="11" transform="rotate(144 6 8)" /><ellipse cx="-6" cy="8" rx="7" ry="11" transform="rotate(216 -6 8)" />
        <ellipse cx="-9" cy="-3" rx="7" ry="11" transform="rotate(288 -9 -3)" />
      </g>
    </g>
    <g fill="var(--champagne)">
      <circle cx="64" cy="121" r="3" /><circle cx="416" cy="121" r="3" />
      <circle cx="132" cy="139" r="2" /><circle cx="348" cy="139" r="2" />
    </g>
  </svg>
)

const PeonyBloom = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <g key={`outer-${angle}`} transform={`rotate(${angle})`}>
        <ellipse cy="-19" rx="13" ry="25" fill="#d98f91" opacity=".8" />
        <ellipse cy="-18" rx="9" ry="20" fill="#f3c3bd" opacity=".92" />
      </g>
    ))}
    {[22, 67, 112, 157, 202, 247, 292, 337].map((angle) => (
      <g key={`inner-${angle}`} transform={`rotate(${angle})`}>
        <ellipse cy="-11" rx="8" ry="15" fill="#e8a9a5" />
        <ellipse cy="-10" rx="5" ry="11" fill="#f8d5ca" />
      </g>
    ))}
    <circle r="8" fill="#c88769" />
    <circle r="4" fill="#f1d395" />
  </g>
)

type FloralPlacement =
  | 'top-right'
  | 'middle-right'
  | 'bottom-right'
  | 'top-left'
  | 'middle-left'
  | 'bottom-left'

const floralPlacements: Record<FloralPlacement, { className: string; transform?: string }> = {
  'top-right': { className: 'right-0 -top-14' },
  'middle-right': { className: 'right-0 top-1/2 -translate-y-1/2' },
  'bottom-right': { className: 'right-0 -bottom-14', transform: 'scaleY(-1)' },
  'top-left': { className: 'left-0 -top-14', transform: 'scaleX(-1)' },
  'middle-left': { className: 'left-0 top-1/2 -translate-y-1/2', transform: 'scaleX(-1)' },
  'bottom-left': { className: 'left-0 -bottom-14', transform: 'scale(-1, -1)' },
}

const FloralBackdrop = ({ placement = 'top-right' }: { placement?: FloralPlacement }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    <svg
      viewBox="0 0 300 440"
      className={`absolute h-[390px] w-[250px] opacity-55 ${floralPlacements[placement].className}`}
      style={{ transform: floralPlacements[placement].transform }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M298 -8C270 38 260 73 270 115c11 45 2 69-12 103-17 42-7 88-22 135-9 29-12 47-13 67" stroke="#71836c" strokeWidth="3" />
      <path d="M273 64c-23-8-34-23-32-40 21 4 33 17 32 40ZM270 116c23-15 39-12 50 2-15 17-32 19-50-2ZM258 171c-24-5-37-19-36-36 22 2 36 15 36 36ZM251 229c24-14 40-11 50 4-16 16-33 17-50-4ZM241 292c-24-4-34-18-33-35 22 2 33 14 33 35ZM220 352c22-12 38-9 46 6-15 13-31 14-46-6Z" fill="#82977c" opacity=".88" />
      <path d="M291 31c-17-5-25-15-24-27 15 3 24 12 24 27ZM262 91c-17-5-25-15-24-27 15 3 24 12 24 27ZM245 203c-17-5-25-15-24-27 15 3 24 12 24 27ZM222 269c18-9 32-6 39 6-13 11-27 11-39-6Z" fill="#a5b298" />

      <PeonyBloom x={278} y={51} scale={1.22} />
      <PeonyBloom x={259} y={183} scale={1} />
      <PeonyBloom x={251} y={302} scale={0.78} />

      <g fill="#fffdf8" stroke="#d7c5ad" strokeWidth="1">
        <circle cx="232" cy="29" r="5" /><circle cx="246" cy="17" r="4" /><circle cx="257" cy="37" r="5" />
        <circle cx="224" cy="47" r="4" /><circle cx="239" cy="58" r="5" /><circle cx="252" cy="72" r="4" />
        <circle cx="236" cy="146" r="4" /><circle cx="251" cy="132" r="5" /><circle cx="260" cy="151" r="4" />
        <circle cx="231" cy="165" r="5" /><circle cx="243" cy="180" r="4" />
        <circle cx="220" cy="276" r="4" /><circle cx="234" cy="260" r="5" /><circle cx="244" cy="281" r="4" />
      </g>
      <g fill="#f5e8dc" opacity=".9">
        <circle cx="232" cy="29" r="2" /><circle cx="257" cy="37" r="2" /><circle cx="239" cy="58" r="2" />
        <circle cx="251" cy="132" r="2" /><circle cx="231" cy="165" r="2" /><circle cx="234" cy="260" r="2" />
      </g>
    </svg>
  </div>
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
    <section className="invitation-hero relative flex min-h-screen items-center justify-center overflow-hidden text-navy">
      <FloralBackdrop placement="top-right" />
      <BotanicalArtwork />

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
        <h1 className="mb-5 text-2xl leading-relaxed text-[var(--royal)]">
          {dummyInvitation.arabicGreeting}
        </h1>

        {/* Title */}
        <p className="mb-2 font-cormorant text-sm uppercase tracking-[0.24em] text-[var(--royal)]">
          {dummyInvitation.title}
        </p>

        {/* Names */}
        <h2 className="mb-1 font-great-vibes text-5xl leading-tight text-[var(--rose-deep)] md:text-6xl">
          {dummyInvitation.bride}
        </h2>
        <p className="mb-1 font-great-vibes text-3xl text-[var(--champagne)]">{copy.ampersand}</p>
        <h2 className="mb-6 font-great-vibes text-5xl leading-tight text-[var(--rose-deep)] md:text-6xl">
          {dummyInvitation.groom}
        </h2>

        {/* Date */}
        <p className="mb-5 font-cormorant text-xl tracking-wide text-[var(--navy)]">
          {dummyInvitation.day}, {dummyInvitation.date}
        </p>

        {/* Verse */}
        <p className="px-10 text-center font-poppins text-xs italic leading-relaxed whitespace-pre-line text-[var(--royal)]">
          {dummyInvitation.verseMalay}
        </p>
      </div>
    </section>
  )
}

// Doa / Verse Section
// const DoaSection = () => (
//   <section className="py-16 px-6 bg-gradient-to-b from-pearl to-ice">
//     <div className="max-w-xl mx-auto">
//       <SectionDivider />
//       <h3 className="text-3xl font-cormorant text-center mb-8 text-navy">
//       {copy.sections.prayerTitle}
//       </h3>
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-silver/50">
//         <p className="text-xl md:text-2xl font-great-vibes text-center text-navy leading-relaxed mb-6">
//           {dummyInvitation.verseMalay}
//         </p>
//         <div className="flex justify-center gap-4">
//           {[...Array(3)].map((_, i) => (
//             <PearlDot key={i} size={12} />
//           ))}
//         </div>
//       </div>
//     </div>
//   </section>
// )

const CouplePortrait = ({ name, source }: { name: string; source?: string }) => {
  const [imageLoaded, setImageLoaded] = React.useState(false)
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  return (
    <div className="relative h-36 w-24 shrink-0">
      <svg
        aria-hidden="true"
        viewBox="0 0 120 180"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M60 4c7 9 15 11 24 8-1 10 3 18 12 23-8 7-11 15-8 24 12 1 20 9 23 19-9 5-13 13-12 23 1 29-17 48-39 70-22-22-40-41-39-70 1-10-3-18-12-23 3-10 11-18 23-19 3-9 0-17-8-24 9-5 13-13 12-23 9 3 17 1 24-8Z" stroke="var(--champagne)" strokeWidth="2.5" />
        <path d="M60 13c23 0 39 18 39 43v49c0 25-16 42-39 61-23-19-39-36-39-61V56c0-25 16-43 39-43Z" stroke="var(--champagne)" strokeWidth="1.2" />
        <circle cx="60" cy="6" r="3" fill="var(--champagne)" />
        <circle cx="60" cy="174" r="3" fill="var(--champagne)" />
      </svg>
      <div className="absolute inset-[15px] flex items-center justify-center overflow-hidden rounded-[50%] border border-[var(--champagne)]/70 bg-gradient-to-br from-white to-[var(--ice)] shadow-inner">
        {!imageLoaded && (
          <span className="font-great-vibes text-4xl text-[var(--rose-deep)]">
            {initials}
          </span>
        )}
        {source && (
          <Image
            src={source}
            alt={name}
            fill
            sizes="74px"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(false)}
          />
        )}
      </div>
    </div>
  )
}

// Couple + Parents Section
const CoupleSection = () => {
  const parties = [
    {
      label: copy.contactSides.bride,
      contacts: dummyInvitation.contacts.filter((contact) => contact.side === copy.contactSides.bride),
    },
    // {
    //   label: copy.contactSides.groom,
    //   contacts: dummyInvitation.contacts.filter((contact) => contact.side === copy.contactSides.groom),
    // },
  ]

  return (
    <>
      <section className="relative overflow-hidden bg-white px-6 py-12 text-gray-700">
        <FloralBackdrop placement="middle-right" />
        <div className="relative z-10 mx-auto max-w-xl text-center">
          <p className="font-cormorant text-2xl leading-relaxed text-[var(--navy)]">
            {dummyInvitation.arabicGreeting}
          </p>
          <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed">
            Assalamualaikum dan Selamat Sejahtera
            <br />
            Dengan nama Allah yang Maha Pengasih
            <br />
            lagi Maha Penyayang
          </p>

          <div className="mt-8 space-y-6">
            {parties.map((party) => (
              <div key={party.label}>
                <h3 className="mb-2 font-cormorant text-lg tracking-wide">
                  {party.label}
                </h3>
                {party.contacts.map((contact, index) => (
                  <React.Fragment key={`${contact.name}-${index}`}>
                    {index > 0 && (
                      <p className="font-cormorant text-lg text-[var(--rose)]">
                        {copy.ampersand}
                      </p>
                    )}
                    <p className="font-cormorant text-xl font-semibold uppercase leading-tight tracking-wide text-[var(--rose-deep)]">
                      {contact.name}
                    </p>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-9 max-w-sm text-sm leading-relaxed">
            {copy.sections.familyInvitation}
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-6 pb-12 pt-6 text-gray-700">
        <FloralBackdrop placement="bottom-left" />
        <div className="relative z-10 mx-auto max-w-sm space-y-10">
          <div className="flex items-center gap-4">
            <CouplePortrait name={dummyInvitation.bride} source={dummyInvitation.gallery[0]} />
            <p className="min-w-0 flex-1 text-center font-cormorant text-2xl font-medium uppercase leading-tight tracking-wide text-[var(--rose-deep)]">
              {dummyInvitation.bride}
            </p>
          </div>
          <p className="text-center font-cormorant text-lg italic text-[var(--rose)]">
            dengan pilihan pasangannya
          </p>
          <div className="flex items-center gap-4">
            <p className="min-w-0 flex-1 text-center font-cormorant text-2xl font-medium uppercase leading-tight tracking-wide text-[var(--rose-deep)]">
              {dummyInvitation.groom}
            </p>
            <CouplePortrait name={dummyInvitation.groom} source={dummyInvitation.gallery[1]} />
          </div>
          <SectionDivider />
        </div>
      </section>
    </>
  )
}

// Event Details Section
const EventDetails = () => {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-16 text-navy">
      <FloralBackdrop placement="top-left" />
      <div className="relative z-10 mx-auto max-w-xl">
        <SectionDivider />
        <h3 className="text-3xl font-cormorant text-center mb-8">
          {copy.sections.eventDetailsTitle}
        </h3>

        {/* Date & Time Card */}
        <div className="mb-6 rounded-2xl border border-silver/60 bg-white/75 p-8 shadow-lg shadow-[var(--navy)]/5 backdrop-blur-sm">
          <p className="mb-4 text-sm uppercase tracking-wider text-[var(--rose-deep)]">{copy.sections.dateTimeTitle}</p>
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
        <div className="rounded-2xl border border-silver/60 bg-white/75 p-8 shadow-lg shadow-[var(--navy)]/5 backdrop-blur-sm">
          <p className="mb-4 text-sm uppercase tracking-wider text-[var(--rose-deep)]">{copy.sections.locationTitle}</p>
          <h4 className="text-2xl font-great-vibes mb-3 text-navy">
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
    <section className="relative overflow-hidden bg-white px-6 py-12 text-navy">
      <FloralBackdrop placement="middle-left" />
      <div className="relative z-10 mx-auto max-w-xl text-center">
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
              className="rounded-xl border border-silver/60 bg-white/75 p-2 shadow-md backdrop-blur-sm sm:p-4"
            >
              <p className="whitespace-nowrap text-2xl sm:text-4xl font-great-vibes text-rose-deep mb-2">
                {item.value.toString().padStart(2, '0')}
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-wider text-royal">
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
    <section className="relative overflow-hidden bg-white py-16 px-6 text-navy">
      <FloralBackdrop placement="bottom-right" />
      <div className="relative z-10 mx-auto max-w-xl">
        <h3 className="mb-8 text-center font-great-vibes text-4xl text-navy">
          {copy.sections.programTitle}
        </h3>

        <ol className="mx-auto max-w-xs">
          {dummyInvitation.program.map((item, index) => (
            <li
              key={`${item.time}-${item.activity}-${index}`}
              className="relative flex flex-col items-center pb-7 text-center last:pb-0"
            >
              <p className="text-sm font-medium leading-5">{item.time}</p>
              <p className="text-base leading-6 text-[var(--navy)]/85">{item.activity}</p>
              {index < dummyInvitation.program.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-6 w-px -translate-x-1/2 bg-[var(--navy)]/60"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Gallery Section
const Gallery = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 px-6 text-navy">
      <FloralBackdrop placement="middle-right" />
      <div className="relative z-10 max-w-xl mx-auto">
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
                className="absolute inset-0 bg-gradient-to-br from-[var(--rose)] to-[var(--sage)]"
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
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--rose-deep)]/50 to-[var(--champagne)]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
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
    <section className="relative overflow-hidden bg-white px-6 py-16 text-navy">
      <FloralBackdrop placement="top-left" />
      <div className="relative z-10 max-w-xl mx-auto text-center">
        <SectionDivider />
        <h3 className="text-2xl font-cormorant mb-8">
          {copy.sections.closingTitle}
        </h3>

        <p className="mb-6 font-poppins text-lg leading-relaxed text-royal md:text-xl">
          {copy.sections.closingMessage}
        </p>

        {/* Seal */}
        <div className="relative inline-block mb-8">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-champagne to-rose shadow-[0_0_20px_var(--champagne)]">
            <span className="text-3xl font-great-vibes text-navy">
              {dummyInvitation.sealInitials}
            </span>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-champagne/20 blur-xl" />
        </div>

        <p className="text-sm uppercase tracking-wider text-royal">
          {copy.sections.footerMessage}
        </p>
      </div>
    </section>
  )
}

// MainContent Component
export default function MainContent({ onRsvp }: { onRsvp: () => void }) {
  return (
    <main className="invitation-main mx-auto min-h-screen max-w-[480px] bg-white">
      {/* Hero */}
      <Hero />

      {/* Doa / Verse */}
      {/* <DoaSection /> */}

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

      <div className="relative overflow-hidden bg-white px-6 py-10 text-center">
        <FloralBackdrop placement="bottom-right" />
        <button
          type="button"
          onClick={onRsvp}
          className="relative z-10 rounded-full bg-[var(--rose-deep)] px-8 py-3 font-poppins text-sm font-medium tracking-wide text-white shadow-md transition-colors hover:bg-[var(--navy)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--rose-deep)]"
        >
          Sahkan Kehadiran
        </button>
      </div>

      {/* Closing */}
      <ClosingSection />

      {/* Bottom padding for nav */}
      <div className="invitation-bottom-spacer h-[90px]" />
    </main>
  )
}
