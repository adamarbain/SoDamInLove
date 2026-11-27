'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { dummyInvitation } from '@/data/invitation';

interface MusicPlayerProps {
  onStartAvailable: (start: () => void) => void;
}

export default function MusicPlayer({ onStartAvailable }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const unavailableRef = useRef(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const { copy } = dummyInvitation;

  const markUnavailable = useCallback((error?: unknown) => {
    if (unavailableRef.current) return;
    unavailableRef.current = true;
    setIsPlaying(false);
    setUnavailable(true);
    console.warn('Invitation audio file is unavailable.', error);
  }, []);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || unavailableRef.current) return;

    try {
      void audio.play().catch(markUnavailable);
    } catch (error) {
      markUnavailable(error);
    }
  }, [markUnavailable]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => markUnavailable();

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    onStartAvailable(startPlayback);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      onStartAvailable(() => {});
    };
  }, [markUnavailable, onStartAvailable, startPlayback]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio || unavailable) return;

    if (!isPlaying) {
      audio.muted = false;
      setIsMuted(false);
      startPlayback();
      return;
    }

    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const buttonLabel = unavailable
    ? copy.music.unavailable
    : !isPlaying
      ? copy.music.play
      : isMuted
        ? copy.music.unmute
        : copy.music.mute;

  return (
    <>
      <audio
        ref={audioRef}
        className="hidden"
        src={dummyInvitation.audioPath}
        loop
        preload="none"
      />
      <button
        type="button"
        onClick={toggleMusic}
        disabled={unavailable}
        className="fixed right-6 top-6 z-50 rounded-full bg-[var(--navy)]/80 p-3 text-[var(--champagne)] backdrop-blur-sm transition-colors hover:bg-[var(--royal)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--champagne)] disabled:cursor-not-allowed disabled:opacity-70"
        aria-label={buttonLabel}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {isMuted || !isPlaying ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18V5l12-2v13M9 18c0 1.1-1.6 2-3.5 2S2 19.1 2 18s1.6-2 3.5-2S9 16.9 9 18Zm12-2c0 1.1-1.6 2-3.5 2S14 17.1 14 16s1.6-2 3.5-2 3.5.9 3.5 2ZM9 9l12-2" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12" />
          )}
        </svg>
      </button>
    </>
  );
}
