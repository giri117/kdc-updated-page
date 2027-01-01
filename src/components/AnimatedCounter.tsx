import React, { useEffect, useState } from 'react';
import { useRevealVisible } from './ScrollReveal';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  formatLocale?: boolean;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  formatLocale = false,
  durationMs = 1100,
}) => {
  const isVisible = useRevealVisible();
  const [count, setCount] = useState<number>(target);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !isVisible) {
      if (isVisible) setCount(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    setCount(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, target, durationMs]);

  const formatted = formatLocale ? count.toLocaleString('en-IN') : String(count);

  return (
    <>
      {formatted}
      {suffix}
    </>
  );
};
