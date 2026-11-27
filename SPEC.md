{
  "name": "vscode_askQuestions",
  "arguments": {
    "questions": [
      {
        "header": "Project Structure",
        "message": "Do you want to create a new Next.js project in the current folder?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Google Fonts",
        "message": "Do you want to set up the three Google fonts with next/font in layout.tsx?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "CSS Variables",
        "message": "Do you want to expose the Google fonts as CSS variables in globals.css?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Color Variables",
        "message": "Do you want to add color variables from the spec in globals.css?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Base Body Style",
        "message": "Do you want to add a base body style (pearl background, navy text, Poppins) in globals.css?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Keyframes",
        "message": "Do you want to add keyframes for: fade-in, twinkle, pulse-soft, slide-left, slide-right in globals.css?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Data File",
        "message": "Do you want to create src/data/invitation.ts with dummy data from the spec?",
        "options": ["Yes", "No"],
        "multiSelect": false
      },
      {
        "header": "Page Component",
        "message": "Do you want to create page.tsx that renders a placeholder <Invitation /> component?",
        "options": ["Yes", "No"],
        "multiSelect": false
      }
    ]
  }
}# Wedding Invitation Website: SPEC

A mobile-first digital wedding invitation (Malay language UI). Attach this file to every prompt.

## Stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- Fonts via `next/font/google`: Great Vibes (names/script), Cormorant Garamond (headings), Poppins (body/UI)
- Only extra dependency allowed: `googleapis` (for Google Sheets). Do not add other libraries.
- Animations: CSS/Tailwind only. No animation library.

## Project structure
```
src/
  app/
    page.tsx                  # renders <Invitation />
    layout.tsx                # fonts, metadata, global background
    globals.css               # theme CSS variables, keyframes
    api/rsvp/route.ts         # POST -> append row to Google Sheet
  components/
    Invitation.tsx            # state: opened, activePopup; mounts everything
    Cover.tsx                 # closed screen with seal
    MainContent.tsx           # long scrolling page (all sections)
    BottomNav.tsx             # 4 fixed icons
    Modal.tsx                 # reusable popup with blurred backdrop
    popups/ContactPopup.tsx
    popups/CalendarPopup.tsx
    popups/RsvpPopup.tsx
    popups/LocationPopup.tsx
    MusicPlayer.tsx           # hidden <audio> + mute toggle
    useAutoScroll.ts          # auto-scroll hook
  data/invitation.ts          # ALL text/dates/contacts live here (dummy data)
public/
  images/                     # user supplies: hero.jpg, gallery-1.jpg ... gallery-6.jpg
  audio/music.mp3             # user supplies
```
Every component must still render if an image or audio file is missing (use a gradient fallback).

## Data (`src/data/invitation.ts`), dummy values, easy to edit
- groom: "Danial", bride: "Aina", seal initials: "AD"
- Title: "Walimatul Urus"
- Date: Saturday (Sabtu), 27 March 2027, 11:30 AM to 4:00 PM, timezone Asia/Kuala_Lumpur
- Venue: "Tiffany Hall, Magica Subang"
- Address: "No. 3 Jalan Zuhal U5/179, Level 4, Star Avenue Lifestyle Mall, 40150 Shah Alam, Selangor"
- Verse (Malay) and the Arabic greeting "السلام عليكم ورحمة الله وبركاته"
- Contacts (dummy): 4 people, each with name, side ("Pihak Lelaki" / "Pihak Perempuan"), phone `60123456789`
- Program (dummy): 11:30 Ketibaan tetamu, 12:30 Ketibaan pengantin, 1:00 Jamuan, 3:30 Bergambar, 4:00 Bersurai
- Gallery: array of image paths

## Visual design (based on the venue photo: ice-blue, crystal, seashell, glass floor)
Palette (CSS variables):
- `--navy: #0B1B3F`  `--royal: #1E3A8A`  `--sky: #7FB2E5`  `--ice: #DCEBFA`
- `--pearl: #F7FAFD`  `--silver: #C9D3E0`  `--champagne: #E6D3A3` (accent for glow/lines)

Motifs (draw with CSS/SVG, no image files needed):
- Scallop / seashell fan pattern (reference: the shell-shaped chairs) as section dividers and card corners
- Pearl dots and thin champagne glowing lines
- Soft "hanging crystal" sparkles: small twinkling dots falling slowly in the hero background
- Glass-floor feel: subtle vertical light reflections / gradient at the bottom of the hero
Tone: elegant, dreamy, luxurious, calm. Rounded cards with soft glow. Text colors: navy on light, pearl on dark.

## Screens and behavior

### 1. Cover (before opening)
- Full screen, two panels (left/right) in a navy-to-royal gradient with a faint scallop pattern.
- Center: round "pearl seal" button showing the initials (Great Vibes), with a gentle pulse. Small text under it: "Ketik untuk buka".
- On tap: panels slide apart (about 1.2s), cover unmounts, music starts (the tap counts as the user gesture), main content fades in, auto-scroll begins after about 2s.

### 2. Main page (one long scrolling page, max-width ~480px centered, full height sections)
1. Hero: Arabic greeting, "Walimatul Urus", names (Great Vibes) with "&", day/date, short verse. Hall photo (`hero.jpg`) as a blurred, darkened background.
2. Doa / verse section
3. Couple + parents: invitation text and names (dummy)
4. Event details: date, time, venue card
5. Countdown to 27 Mar 2027 11:30 (days, hours, minutes, seconds)
6. Program (timeline)
7. Gallery: grid or horizontal slider of the supplied images
8. Closing "Terima kasih" + footer
Leave bottom padding so the nav never covers content.

### 3. Auto-scroll
- Starts after opening. Scrolls slowly and smoothly (about 40 px/second) using `requestAnimationFrame` to the very end, then stops.
- Pauses immediately on user touch, wheel or drag, and when any popup is open.
- Resumes after 4s of inactivity unless the end has been reached.
- Respects `prefers-reduced-motion` (no auto-scroll).

### 4. Music
- Hidden `<audio loop>` playing `/audio/music.mp3`, started when the cover opens.
- Small floating mute/unmute button, top right, always visible.

### 5. Bottom navigation (fixed, 4 items, always visible after opening)
Icons with labels: Hubungi (phone), Kalendar (calendar), RSVP (message), Lokasi (map pin).
Bar color: navy glass with blur, active item in champagne. Tapping an item opens a popup on the same page and never navigates.

### 6. Popups (shared `Modal`)
- Centered card (max-width ~380px), rounded, pearl background.
- Background page gets `backdrop-filter: blur(6px)` and a dark overlay; page scroll locked while open.
- Close with a close button, tap on the backdrop, or the Esc key. Fade/scale animation.

**Hubungi:** title "Hubungi". 4 rows: name + side on the left; on the right a phone icon (`tel:`) and a green WhatsApp icon (`https://wa.me/<number>`).

**Kalendar:** title "Simpan Tarikh". Three buttons:
1. "Google Calendar": opens `https://calendar.google.com/calendar/render?action=TEMPLATE&text=...&dates=20270327T113000/20270327T160000&ctz=Asia/Kuala_Lumpur&details=...&location=...`
2. "Apple Calendar": downloads an `.ics` file
3. "Calendar Lain": downloads the same `.ics` (works with Outlook and others)
The `.ics` is generated client-side as a Blob (event title, start, end, location, description).

**RSVP** (title "Kehadiran / RSVP"), fields in this order:
1. "Nama" (text, required)
2. "Adakah anda akan hadir?": two toggle buttons "Tidak hadir" / "Ya, hadir" (default "Ya, hadir")
3. "Dari": radio cards "Pihak Pengantin Lelaki" / "Pihak Pengantin Perempuan" (required)
4. "Bilangan kehadiran": row "Tetamu / Termasuk anda" with a - and + stepper, min 1, max 10 (hidden when "Tidak hadir")
5. "Ucapan (Jika ada)": textarea, placeholder "Tulis ucapan atau doa anda"
Footer buttons: "Tutup" (outline) and "Hantar" (filled). Validate, show loading state, then a success message ("Terima kasih!") or an error message. Submits to `POST /api/rsvp`.

**Lokasi:** title "Lokasi". Venue name, full address, and two buttons:
- "Google Maps": `https://www.google.com/maps/search/?api=1&query=<encoded venue + address>`
- "Waze": `https://waze.com/ul?q=<encoded venue + address>&navigate=yes`
Open in a new tab.

## API and Google Sheets (`/api/rsvp`)
- Server-side only. Uses a Google service account via `googleapis`.
- Env vars in `.env.local` (never committed): `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` (use the service-account JSON's valid PEM `private_key`, preserving its BEGIN/END markers; literal `\n` sequences are normalized), `GOOGLE_SHEET_ID`.
- Sheet tab name: `RSVP`. Columns: Timestamp (Asia/Kuala_Lumpur), Nama, Kehadiran, Dari, Bilangan, Ucapan.
- Validate input on the server (name required, side required, guests 0-10, trim and cap text lengths), return JSON `{ ok: true }` or `{ ok: false, error }` with proper status codes.

## Quality rules
- Mobile first (test at 375px width); desktop shows the same centered column on a decorated background.
- Accessible: buttons have labels, focus states visible, modal traps focus and closes with Esc.
- No hard-coded text in components: read everything from `src/data/invitation.ts`.
- Keep each file small and focused.
