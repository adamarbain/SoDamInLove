'use client';

import { useEffect, useRef } from 'react';

export function useAutoScroll(enabled: boolean, startDelay = 2000) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scrollContainerRef.current;
    if (!enabled || !element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    let frameId = 0;
    let pauseUntil = 0;
    let previousFrameTime: number | null = null;

    const pauseForUserActivity = () => {
      pauseUntil = performance.now() + 4000;
      previousFrameTime = null;
    };

    const animate = (time: number) => {
      if (previousFrameTime === null) previousFrameTime = time;
      const elapsed = Math.min(time - previousFrameTime, 100);
      previousFrameTime = time;

      if (time >= pauseUntil) {
        const target = element.scrollHeight - element.clientHeight;
        const distance = target - element.scrollTop;

        if (distance <= 1) return;
        element.scrollTop += Math.min(distance, elapsed * 0.04);
      }

      frameId = requestAnimationFrame(animate);
    };

    const startTimer = window.setTimeout(() => {
      previousFrameTime = null;
      frameId = requestAnimationFrame(animate);
    }, startDelay);

    element.addEventListener('wheel', pauseForUserActivity, { passive: true });
    element.addEventListener('touchstart', pauseForUserActivity, { passive: true });
    element.addEventListener('touchmove', pauseForUserActivity, { passive: true });
    element.addEventListener('pointerdown', pauseForUserActivity);
    element.addEventListener('dragstart', pauseForUserActivity);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(frameId);
      element.removeEventListener('wheel', pauseForUserActivity);
      element.removeEventListener('touchstart', pauseForUserActivity);
      element.removeEventListener('touchmove', pauseForUserActivity);
      element.removeEventListener('pointerdown', pauseForUserActivity);
      element.removeEventListener('dragstart', pauseForUserActivity);
    };
  }, [enabled, startDelay]);

  return scrollContainerRef;
}
