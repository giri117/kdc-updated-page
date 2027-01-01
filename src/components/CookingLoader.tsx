import React, { useEffect, useState } from 'react';
import { CookingPotAnimation } from './CookingPotAnimation';

interface CookingLoaderProps {
  onComplete?: () => void;
}

const MIN_SHOW_MS = 950;
const MAX_WAIT_MS = 6500;
const FADE_OUT_MS = 380;

/**
 * Full-screen frosted translucent cooking loader with NO horizontal line.
 * Plays while the website loads and fades away completely once loaded.
 * Tap anywhere to skip immediately; respects prefers-reduced-motion.
 */
export const CookingLoader: React.FC<CookingLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'active' | 'fading' | 'done'>('active');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('done');
      onComplete?.();
      return;
    }

    const startTime = performance.now();
    let dismissed = false;
    let fadeTimer = 0;
    let doneTimer = 0;

    const beginDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      const elapsed = performance.now() - startTime;
      const waitRemaining = Math.max(0, MIN_SHOW_MS - elapsed);

      fadeTimer = window.setTimeout(() => {
        setPhase('fading');
        doneTimer = window.setTimeout(() => {
          setPhase('done');
          onComplete?.();
        }, FADE_OUT_MS);
      }, waitRemaining);
    };

    if (document.readyState === 'complete') {
      beginDismiss();
    } else {
      window.addEventListener('load', beginDismiss, { once: true });
    }

    // Safety fallback so a slow external asset never traps the user
    const safetyTimer = window.setTimeout(beginDismiss, MAX_WAIT_MS);

    return () => {
      window.removeEventListener('load', beginDismiss);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (phase === 'done') return;
    setPhase('fading');
    window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 220);
  };

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Preparing Kanaka Durga Caterers"
      onClick={handleSkip}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-4 overflow-hidden cursor-pointer select-none backdrop-blur-[10px] bg-gradient-to-br from-[#17120C]/84 via-[#1F170F]/78 to-[#120E09]/88 transition-opacity duration-[380ms] ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Soft warm radial kitchen glow (zero horizontal lines) */}
      <div
        className="w-[22rem] h-[22rem] rounded-full blur-3xl pointer-events-none absolute"
        style={{
          background:
            'radial-gradient(circle, rgba(229,193,88,0.22) 0%, rgba(217,83,30,0.08) 50%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <CookingPotAnimation size="lg" />

        <p className="mt-3 font-brand-name text-lg sm:text-xl text-[#F7DF94] tracking-wide drop-shadow">
          Kanaka Durga Caterers
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[#E8DBC5]/85 tracking-wide">
          Preparing fresh authentic flavors…
        </p>
      </div>
    </div>
  );
};
