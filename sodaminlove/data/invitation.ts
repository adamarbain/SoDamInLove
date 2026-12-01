const invitationCopy = {
  coverPrompt: 'Klik untuk buka',
  openInvitation: 'Buka undangan',
  ampersand: '&',
  contactSides: {
    groom: 'Pihak Lelaki',
    bride: 'Pihak Perempuan',
  },
  sections: {
    prayerTitle: 'Doa & Ucapan',
    coupleTitle: 'Undangan Dari',
    groomRole: 'Pengantin Lelaki',
    brideRole: 'Pengantin Perempuan',
    familyIntro: 'Bersama keluarga:',
    familyInvitation:
      'Dengan memohon rahmat dan ridha Allah SWT, kami mengundang anda untuk bersama-sama meraikan majlis perkahwinan anak-anak kami.',
    maleParentRole: 'Bapa',
    femaleParentRole: 'Ibu',
    eventDetailsTitle: 'Butiran Majlis',
    dateTimeTitle: 'Tarikh & Masa',
    locationTitle: 'Lokasi',
    countdownTitle: 'Mengira Masa Ke Majlis',
    countdownUnits: ['Hari', 'Jam', 'Minit', 'Saat'],
    programTitle: 'Tentatif Majlis',
    galleryTitle: 'Galeri Foto',
    galleryAltPrefix: 'Galeri foto',
    closingTitle: 'Terima Kasih',
    closingMessage: 'Kami mengucapkan terima kasih atas kehadiran dan doa restu anda.',
    footerMessage: 'Selamat Menyambut Perkahwinan',
  },
  navigation: {
    contact: 'Hubungi',
    calendar: 'Kalendar',
    rsvp: 'RSVP',
    location: 'Lokasi',
  },
  popup: {
    close: 'Tutup',
    contactTitle: 'Hubungi',
    phoneAction: 'Telefon',
    whatsappAction: 'WhatsApp',
    calendarTitle: 'Simpan Tarikh',
    googleCalendar: 'Google Calendar',
    appleCalendar: 'Apple Calendar',
    otherCalendar: 'Calendar Lain',
    locationTitle: 'Lokasi',
    googleMaps: 'Google Maps',
    waze: 'Waze',
  },
  calendar: {
    invalidDateTime: 'Tarikh atau masa majlis tidak sah.',
    invalidRange: 'Masa mula dan tamat majlis diperlukan.',
    unknownMonth: 'Bulan tidak dikenali',
  },
  rsvp: {
    title: 'Kehadiran / RSVP',
    nameLabel: 'Nama',
    attendanceLabel: 'Adakah anda akan hadir?',
    attendanceNo: 'Tidak hadir',
    attendanceYes: 'Ya, hadir',
    sideLabel: 'Dari',
    groomSide: 'Pihak Pengantin Lelaki',
    brideSide: 'Pihak Pengantin Perempuan',
    guestsLabel: 'Bilangan kehadiran',
    guestsDescription: 'Tetamu / Termasuk anda',
    guestsDecrease: 'Kurangkan bilangan kehadiran',
    guestsIncrease: 'Tambah bilangan kehadiran',
    messageLabel: 'Ucapan (Jika ada)',
    messagePlaceholder: 'Tulis ucapan atau zanda',
    close: 'Tutup',
    submit: 'Hantar',
    submitting: 'Menghantar...',
    successTitle: 'Terima kasih!',
    successMessage: 'Maklum balas kehadiran anda telah diterima.',
    missingNameOrSide: 'Sila isi nama dan pilih pihak pengantin.',
    submitError: 'Maaf, RSVP anda tidak dapat dihantar. Sila cuba lagi.',
  },
  music: {
    play: 'Mainkan muzik',
    mute: 'Senyapkan muzik',
    unmute: 'Bunyikan muzik',
    unavailable: 'Muzik tidak tersedia',
  },
  api: {
    invalidData: 'Maklumat RSVP tidak sah.',
    nameRequired: 'Nama diperlukan.',
    invalidAttendance: 'Pilihan kehadiran tidak sah.',
    sideRequired: 'Sila pilih pihak pengantin.',
    invalidGuests: 'Bilangan kehadiran mestilah antara 0 hingga 10.',
    invalidMessage: 'Ucapan tidak sah.',
    notConfigured: 'Perkhidmatan RSVP belum dikonfigurasikan.',
    submitError: 'RSVP tidak dapat dihantar buat masa ini. Sila cuba lagi.',
  },
} as const;

export interface InvitationData {
  groom: string;
  bride: string;
  sealInitials: string;
  title: string;
  day: string;
  date: string;
  time: string;
  timezone: string;
  venue: string;
  address: string;
  verseMalay: string;
  arabicGreeting: string;
  heroImage: string;
  audioPath: string;
  contacts: Array<{
    name: string;
    side: typeof invitationCopy.contactSides.groom | typeof invitationCopy.contactSides.bride;
    phone: string;
  }>;
  program: Array<{
    time: string;
    activity: string;
  }>;
  gallery: string[];
  copy: typeof invitationCopy;
}

export const dummyInvitation: InvitationData = {
  groom: "Adam",
  bride: "Aida Sophea",
  sealInitials: "AA",
  title: "Walimatul Urus",
  day: "Sabtu",
  date: "27 Mac 2027",
  time: "11:30 Pagi - 4:00 Petang",
  timezone: "Asia/Kuala_Lumpur",
  venue: "Tiffany Hall, Magica Subang",
  address: "No. 3 Jalan Zuhal U5/179, Level 4, Star Avenue Lifestyle Mall, 40150 Shah Alam, Selangor",
  verseMalay: "Dan Kami menciptakan kamu berpasang-pasangan Surah An-Naba' [78:8]",
  arabicGreeting: "السلام عليكم ورحمة الله وبركاته",
  heroImage: "/images/hero.jpg",
  audioPath: "/audio/music.mp3",
  contacts: [
    { name: "ARBAIN BIN RAMLI", side: invitationCopy.contactSides.groom, phone: "60195587140" },
    { name: "NOR HAINI BINTI GAZALI", side: invitationCopy.contactSides.bride, phone: "60123456789" },
    { name: "MOHD ZAKI BIN ZAINUDIN", side: invitationCopy.contactSides.bride, phone: "6016655422" },
    { name: "HANISAH BINTI AHMAD @ SAID", side: invitationCopy.contactSides.groom, phone: "60193350103" },
  ],
  program: [
    { time: "11:30", activity: "Ketibaan tetamu" },
    { time: "12:30", activity: "Ketibaan pengantin" },
    { time: "13:00", activity: "Jamuan" },
    { time: "15:30", activity: "Bergambar" },
    { time: "16:00", activity: "Bersurai" },
  ],
  gallery: ["/images/gallery-1.jpg", "/images/gallery-2.jpg", "/images/gallery-3.jpg", "/images/gallery-4.jpg", "/images/gallery-5.jpg", "/images/gallery-6.jpg"],
  copy: invitationCopy,
};

// Event date for countdown
export const EVENT_DATE = new Date('2027-03-27T11:30:00+08:00').getTime();