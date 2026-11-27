import { createPrivateKey } from 'node:crypto';
import { google } from 'googleapis';
import { dummyInvitation } from '@/data/invitation';

const { api, rsvp } = dummyInvitation.copy;

type Attendance = typeof rsvp.attendanceYes | typeof rsvp.attendanceNo;
type Side = typeof rsvp.groomSide | typeof rsvp.brideSide;

interface RsvpInput {
  name: string;
  attendance: Attendance;
  side: Side;
  guests: number;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function kualaLumpurTimestamp(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day} ${values.hour}:${values.minute}:${values.second}`;
}

function validateInput(value: unknown): RsvpInput | string {
  if (!isRecord(value)) {
    return api.invalidData;
  }

  if (typeof value.name !== 'string' || !value.name.trim()) {
    return api.nameRequired;
  }
  if (value.attendance !== rsvp.attendanceYes && value.attendance !== rsvp.attendanceNo) {
    return api.invalidAttendance;
  }
  if (value.side !== rsvp.groomSide && value.side !== rsvp.brideSide) {
    return api.sideRequired;
  }
  if (typeof value.guests !== 'number' || !Number.isInteger(value.guests) || value.guests < 0 || value.guests > 10) {
    return api.invalidGuests;
  }
  if (value.message !== undefined && typeof value.message !== 'string') {
    return api.invalidMessage;
  }

  return {
    name: value.name.trim().slice(0, 100),
    attendance: value.attendance,
    side: value.side,
    guests: value.guests,
    message: typeof value.message === 'string' ? value.message.trim().slice(0, 1000) : '',
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: api.invalidData }, { status: 400 });
  }

  const input = validateInput(body);
  if (typeof input === 'string') {
    return Response.json({ ok: false, error: input }, { status: 400 });
  }

  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  if (!email || !privateKey || !spreadsheetId) {
    return Response.json(
      { ok: false, error: api.notConfigured },
      { status: 500 },
    );
  }

  const normalizedPrivateKey = privateKey
    .replace(/\\r\\n/g, '\n')
    .replace(/\\n/g, '\n')
    .trim();
  try {
    createPrivateKey(normalizedPrivateKey);
  } catch {
    console.error('GOOGLE_PRIVATE_KEY must be a valid PEM private key.');
    return Response.json(
      { ok: false, error: api.notConfigured },
      { status: 500 },
    );
  }

  try {
    const auth = new google.auth.JWT({
      email,
      key: normalizedPrivateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'RSVP!A:F',
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [[
          kualaLumpurTimestamp(new Date()),
          input.name,
          input.attendance,
          input.side,
          input.guests,
          input.message,
        ]],
      },
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error('Failed to append RSVP to Google Sheets.', error);
    return Response.json(
      { ok: false, error: api.submitError },
      { status: 500 },
    );
  }
}
