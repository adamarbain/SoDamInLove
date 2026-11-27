import type { InvitationData } from '@/data/invitation';
import { dummyInvitation } from '@/data/invitation';

const { calendar: calendarCopy } = dummyInvitation.copy;

const months: Record<string, string> = {
  Jan: '01',
  Feb: '02',
  Mac: '03',
  Mar: '03',
  Apr: '04',
  Mei: '05',
  May: '05',
  Jun: '06',
  Jul: '07',
  Ogos: '08',
  Aug: '08',
  Sep: '09',
  Okt: '10',
  Oct: '10',
  Nov: '11',
  Dis: '12',
  Dec: '12',
};

function toCalendarDateTime(date: string, time: string) {
  const dateMatch = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(date.trim());
  const timeMatch = /^(\d{1,2}):(\d{2})\s+(Pagi|Petang)$/i.exec(time.trim());

  if (!dateMatch || !timeMatch) {
    throw new Error(calendarCopy.invalidDateTime);
  }

  const [, day, monthName, year] = dateMatch;
  const month = months[monthName];
  if (!month) throw new Error(`${calendarCopy.unknownMonth}: ${monthName}`);

  let hour = Number(timeMatch[1]) % 12;
  if (timeMatch[3].toLowerCase() === 'petang') hour += 12;

  return `${year}${month}${day.padStart(2, '0')}T${String(hour).padStart(2, '0')}${timeMatch[2]}00`;
}

function getEventDateTimes(data: InvitationData) {
  const [startTime, endTime] = data.time.split(' - ');
  if (!startTime || !endTime) {
    throw new Error(calendarCopy.invalidRange);
  }

  return {
    start: toCalendarDateTime(data.date, startTime),
    end: toCalendarDateTime(data.date, endTime),
  };
}

function escapeIcsText(value: string) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(data: InvitationData, text?: string): string {
  const { start, end } = getEventDateTimes(data);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: text || data.title,
    dates: `${start}/${end}`,
    ctz: data.timezone,
    details: `${data.verseMalay}\n\n${data.arabicGreeting}`,
    location: `${data.venue} - ${data.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateIcsBlob(data: InvitationData, text?: string): Blob {
  const { start, end } = getEventDateTimes(data);
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART;TZID=${data.timezone}:${start}`,
    `DTEND;TZID=${data.timezone}:${end}`,
    `SUMMARY:${escapeIcsText(text || data.title)}`,
    `LOCATION:${escapeIcsText(data.venue)}`,
    `DESCRIPTION:${escapeIcsText(`${data.verseMalay}\n\n${data.arabicGreeting}`)}`,
    `UID:${Date.now()}@sodaminlove`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

  return new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
}

export function createIcsDownloadLink(data: InvitationData, text?: string): HTMLAnchorElement {
  const url = URL.createObjectURL(generateIcsBlob(data, text));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.title.replace(/\s/g, '_')}_${data.date.replace(/\s/g, '_')}.ics`;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return link;
}
