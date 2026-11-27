'use client';

import { FormEvent, useState } from 'react';
import { dummyInvitation } from '@/data/invitation';

type Attendance =
  | typeof dummyInvitation.copy.rsvp.attendanceYes
  | typeof dummyInvitation.copy.rsvp.attendanceNo;
type Side =
  | typeof dummyInvitation.copy.rsvp.groomSide
  | typeof dummyInvitation.copy.rsvp.brideSide;

interface SubmitResponse {
  ok: boolean;
  error?: string;
}

function isSubmitResponse(value: unknown): value is SubmitResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'ok' in value &&
    typeof value.ok === 'boolean' &&
    (!('error' in value) || typeof value.error === 'string')
  );
}

export default function RsvpPopup({ onClose }: { onClose: () => void }) {
  const { copy } = dummyInvitation;
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<Attendance>(copy.rsvp.attendanceYes);
  const [side, setSide] = useState<Side | ''>('');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !side) {
      setStatus('error');
      setError(copy.rsvp.missingNameOrSide);
      return;
    }

    setStatus('loading');
    setError('');

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          attendance,
          side,
          guests: attendance === copy.rsvp.attendanceNo ? 0 : guests,
          message: message.trim(),
        }),
      });
      const result: unknown = await response.json();

      if (!response.ok || !isSubmitResponse(result) || !result.ok) {
        throw new Error(
          isSubmitResponse(result) && result.error
            ? result.error
            : copy.rsvp.submitError,
        );
      }

      setStatus('success');
    } catch (submitError) {
      setStatus('error');
      setError(
        submitError instanceof Error
          ? submitError.message
          : copy.rsvp.submitError,
      );
    }
  }

  if (status === 'success') {
    return (
      <div className="mb-2 py-6 text-center" role="status">
        <h2 id="modal-title" className="mb-3 text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
          {copy.rsvp.successTitle}
        </h2>
        <p className="mb-6 text-sm text-[var(--royal)]">
          {copy.rsvp.successMessage}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-[var(--navy)] px-6 py-2.5 text-sm text-[var(--pearl)] transition-colors hover:bg-[var(--royal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--champagne)]"
        >
          {copy.rsvp.close}
        </button>
      </div>
    );
  }

  const isLoading = status === 'loading';

  return (
    <div className="mb-2 max-h-[calc(100dvh-3rem)] overflow-y-auto">
      <h2 id="modal-title" className="mb-5 text-center text-2xl font-[Cormorant_Garamond] text-[var(--navy)]">
        {copy.rsvp.title}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label htmlFor="rsvp-name" className="mb-1.5 block text-sm font-medium text-[var(--navy)]">
            {copy.rsvp.nameLabel}
          </label>
          <input
            id="rsvp-name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            required
            disabled={isLoading}
            autoComplete="name"
            className="w-full rounded-lg border border-[var(--silver)] bg-white px-3 py-2.5 text-sm text-[var(--navy)] outline-none focus-visible:border-[var(--royal)] focus-visible:ring-2 focus-visible:ring-[var(--sky)] disabled:opacity-60"
          />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-[var(--navy)]">
            {copy.rsvp.attendanceLabel}
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {([copy.rsvp.attendanceNo, copy.rsvp.attendanceYes] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={attendance === option}
                disabled={isLoading}
                onClick={() => setAttendance(option)}
                className={`rounded-lg border px-2 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal)] disabled:opacity-60 ${
                  attendance === option
                    ? 'border-[var(--navy)] bg-[var(--navy)] text-[var(--pearl)]'
                    : 'border-[var(--silver)] bg-white text-[var(--navy)] hover:bg-[var(--ice)]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-[var(--navy)]">{copy.rsvp.sideLabel}</legend>
          <div className="grid grid-cols-2 gap-2">
            {([copy.rsvp.groomSide, copy.rsvp.brideSide] as const).map((option) => (
              <label
                key={option}
                className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border px-2 py-2 text-xs leading-tight transition-colors focus-within:ring-2 focus-within:ring-[var(--sky)] ${
                  side === option
                    ? 'border-[var(--navy)] bg-[var(--ice)] text-[var(--navy)]'
                    : 'border-[var(--silver)] bg-white text-[var(--navy)]'
                }`}
              >
                <input
                  type="radio"
                  name="side"
                  value={option}
                  checked={side === option}
                  onChange={() => setSide(option)}
                  required
                  disabled={isLoading}
                  className="accent-[var(--navy)]"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        {attendance === copy.rsvp.attendanceYes && (
          <div className="flex items-center justify-between">
            <label htmlFor="rsvp-guests" className="text-sm font-medium text-[var(--navy)]">
              {copy.rsvp.guestsLabel}
              <span className="mt-0.5 block text-xs font-normal text-[var(--royal)]">
                {copy.rsvp.guestsDescription}
              </span>
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={copy.rsvp.guestsDecrease}
                onClick={() => setGuests((count) => Math.max(1, count - 1))}
                disabled={guests <= 1 || isLoading}
                className="h-8 w-8 rounded-full border border-[var(--silver)] text-lg text-[var(--navy)] disabled:opacity-40"
              >
                -
              </button>
              <output id="rsvp-guests" aria-live="polite" className="min-w-5 text-center text-sm text-[var(--navy)]">
                {guests}
              </output>
              <button
                type="button"
                aria-label={copy.rsvp.guestsIncrease}
                onClick={() => setGuests((count) => Math.min(10, count + 1))}
                disabled={guests >= 10 || isLoading}
                className="h-8 w-8 rounded-full border border-[var(--silver)] text-lg text-[var(--navy)] disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="rsvp-message" className="mb-1.5 block text-sm font-medium text-[var(--navy)]">
            {copy.rsvp.messageLabel}
          </label>
          <textarea
            id="rsvp-message"
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={1000}
            rows={3}
            placeholder={copy.rsvp.messagePlaceholder}
            disabled={isLoading}
            className="w-full resize-y rounded-lg border border-[var(--silver)] bg-white px-3 py-2.5 text-sm text-[var(--navy)] outline-none placeholder:text-[var(--royal)]/60 focus-visible:border-[var(--royal)] focus-visible:ring-2 focus-visible:ring-[var(--sky)] disabled:opacity-60"
          />
        </div>

        {status === 'error' && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg border border-[var(--navy)] px-4 py-2.5 text-sm text-[var(--navy)] transition-colors hover:bg-[var(--ice)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--royal)] disabled:opacity-60"
          >
            {copy.rsvp.close}
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="min-w-24 rounded-lg bg-[var(--navy)] px-4 py-2.5 text-sm text-[var(--pearl)] transition-colors hover:bg-[var(--royal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--champagne)] disabled:cursor-wait disabled:opacity-60"
          >
            {isLoading ? copy.rsvp.submitting : copy.rsvp.submit}
          </button>
        </div>
      </form>
    </div>
  );
}
