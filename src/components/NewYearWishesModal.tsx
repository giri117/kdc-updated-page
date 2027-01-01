import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NewYearWishesModalProps {
  isOpen: boolean;
  onClose: () => void;
  durationMs?: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
  flicker: boolean;
}

const PALETTE = [
  '#F7DF94', // warm champagne gold
  '#E5C158', // KDC antique gold
  '#FFB703', // bright marigold amber
  '#FB7185', // festive rose coral
  '#FF6B35', // firecracker vermilion
  '#6EE7B7', // emerald spark
  '#FFF8E7', // incandescent white-gold
  '#F472B6', // celebratory magenta-pink
];

const FADE_OUT_MS = 400;

export const NewYearWishesModal: React.FC<NewYearWishesModalProps> = ({
  isOpen,
  onClose,
  durationMs = 10000,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'entering' | 'visible' | 'exiting'>('entering');
  const [secondsLeft, setSecondsLeft] = useState<number>(Math.ceil(durationMs / 1000));
  const [barStarted, setBarStarted] = useState(false);

  // Trigger smooth entrance + 10s auto-dismiss countdown
  useEffect(() => {
    if (!isOpen) return;

    setPhase('entering');
    setSecondsLeft(Math.ceil(durationMs / 1000));
    setBarStarted(false);

    const enterRaf = window.requestAnimationFrame(() => {
      setPhase('visible');
      setBarStarted(true);
    });

    const tickInterval = window.setInterval(() => {
      setSecondsLeft(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    let closeTimer = 0;
    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
      closeTimer = window.setTimeout(() => {
        onClose();
      }, FADE_OUT_MS);
    }, durationMs);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.clearTimeout(exitTimer);
        window.clearTimeout(closeTimer);
        setPhase('exiting');
        closeTimer = window.setTimeout(() => {
          onClose();
        }, FADE_OUT_MS);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(enterRaf);
      window.clearInterval(tickInterval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(closeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, durationMs, onClose]);

  const handleDismiss = () => {
    if (phase === 'exiting') return;
    setPhase('exiting');
    window.setTimeout(() => {
      onClose();
    }, FADE_OUT_MS);
  };

  // Full-screen celebratory firecrackers / fireworks canvas engine
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const createBurst = (x: number, y: number, primaryColor?: string, intensity = 1) => {
      const colorA = primaryColor || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const colorB = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = Math.floor((48 + Math.random() * 28) * intensity);

      // Outer chrysanthemum burst ring
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (2.1 + Math.random() * 4.4) * intensity;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.014,
          color: i % 3 === 0 ? colorB : colorA,
          size: 1.6 + Math.random() * 2.2,
          gravity: 0.048,
          flicker: Math.random() > 0.35,
        });
      }

      // Inner bright core crackle
      const coreCount = Math.floor(18 * intensity);
      for (let i = 0; i < coreCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.5 + Math.random() * 1.9) * intensity;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.02 + Math.random() * 0.015,
          color: '#FFF8E7',
          size: 1.4 + Math.random() * 1.8,
          gravity: 0.032,
          flicker: true,
        });
      }
    };

    const launchRocket = (zone?: 'left' | 'right' | 'center') => {
      let startX = width * (0.12 + Math.random() * 0.76);
      if (zone === 'left') startX = width * (0.08 + Math.random() * 0.24);
      if (zone === 'right') startX = width * (0.68 + Math.random() * 0.24);
      if (zone === 'center') startX = width * (0.34 + Math.random() * 0.32);

      const targetY =
        zone === 'center'
          ? height * (0.12 + Math.random() * 0.14)
          : height * (0.16 + Math.random() * 0.34);

      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.6,
        vy: -(7.2 + Math.random() * 3.4),
        targetY,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        trail: [],
      });
    };

    if (prefersReduced) {
      // Static soft golden burst glow for reduced-motion users
      createBurst(width * 0.2, height * 0.26, '#F7DF94', 0.9);
      createBurst(width * 0.8, height * 0.26, '#E5C158', 0.9);
      ctx.clearRect(0, 0, width, height);
      for (const s of sparks) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = 0.7;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    // Immediate celebratory opening salvo framing the centered modal
    createBurst(width * 0.18, height * 0.25, '#F7DF94', 1.1);
    createBurst(width * 0.82, height * 0.24, '#FB7185', 1.05);
    createBurst(width * 0.5, height * 0.15, '#E5C158', 1.15);

    let lastLaunch = performance.now();
    let nextDelay = 620;
    let rafId = 0;

    const animate = (now: number) => {
      // Semi-transparent fade creates natural glowing firecracker trails
      ctx.clearRect(0, 0, width, height);

      if (now - lastLaunch >= nextDelay) {
        const roll = Math.random();
        if (roll < 0.38) {
          launchRocket('left');
          launchRocket('right');
        } else if (roll < 0.68) {
          launchRocket('center');
        } else {
          launchRocket();
        }
        lastLaunch = now;
        nextDelay = 520 + Math.random() * 580;
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.06;

        // Draw rocket comet tail
        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j++) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 2.2;
          ctx.globalAlpha = 0.82;
          ctx.stroke();
        }

        // Glowing rocket head
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF8E7';
        ctx.globalAlpha = 1;
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.6) {
          createBurst(r.x, r.y, r.color, 0.9 + Math.random() * 0.35);
          rockets.splice(i, 1);
        }
      }

      // Update & draw crackling sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flickerAlpha = s.flicker ? s.alpha * (0.65 + Math.random() * 0.35) : s.alpha;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, flickerAlpha));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isVisible = phase === 'visible';
  const totalSeconds = Math.ceil(durationMs / 1000);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-year-wishes-heading"
      onClick={handleDismiss}
      className={`fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-[#0B0907]/80 backdrop-blur-[4px] transition-opacity duration-400 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Full-viewport Firecrackers Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Centered Festive Wishes Card */}
      <div
        onClick={e => e.stopPropagation()}
        className={`relative z-10 w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#211B13]/95 via-[#18140F]/95 to-[#120F0B]/95 border border-[#D4AF37]/75 shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_55px_rgba(212,175,55,0.28)] overflow-hidden transition-all duration-400 ease-out ${
          isVisible ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-3 opacity-0'
        }`}
      >
        {/* Inner Ornamental Gold Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-[20px] border border-[#E5C158]/25 pointer-events-none"
        />

        {/* Ambient Warm Golden Glows */}
        <div
          aria-hidden="true"
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-44 bg-[#D4AF37]/25 rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-64 h-36 bg-[#FB7185]/12 rounded-full blur-3xl pointer-events-none"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close New Year wishes"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#1C1915]/90 hover:bg-[#2C251B] text-[#E5C158] border border-[#D4AF37]/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Card Content */}
        <div className="relative z-10 px-6 sm:px-9 pt-8 pb-7 text-center flex flex-col items-center">
          {/* Official Brand Emblem */}
          <div className="mb-4">
            <BrandLogo size="lg" />
          </div>

          {/* Main Display Heading */}
          <h2
            id="new-year-wishes-heading"
            className="font-highlighted-heading text-3xl sm:text-[42px] leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F7DF94] via-[#E5C158] to-[#F7DF94] drop-shadow"
          >
            Happy New Year!
          </h2>

          {/* Year Accent */}
          <div className="mt-1 mb-4 font-brand-name text-4xl sm:text-5xl tracking-[0.14em] text-[#F7F1E5] drop-shadow-[0_4px_18px_rgba(229,193,88,0.45)] tabular-nums">
            2027
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-2.5 w-44 mb-5" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/80" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#F7DF94]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/80" />
          </div>

          {/* Heartfelt Wish Copy */}
          <div className="space-y-3 text-sm sm:text-[15px] text-[#F1E6D2] leading-relaxed max-w-md">
            <p>
              As we welcome another year of new beginnings, may your days be filled with happiness,
              your homes with togetherness, and your celebrations with delightful flavours.
            </p>
            <p>
              Kanaka Durga Caterers wishes you and your loved ones a deliciously joyful, healthy,
              and prosperous New Year 2027!
            </p>
          </div>

          <p className="mt-4 font-serif italic text-sm sm:text-base text-[#E5C158]">
            — Mr. Parvateesam Viswanadhuni &amp; the KDC Family
          </p>

          {/* Action Row + Countdown Text */}
          <div className="mt-6 flex flex-col items-center gap-2.5 w-full">
            <button
              type="button"
              onClick={handleDismiss}
              className="font-btn btn-gold-shimmer px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#E5C158] to-[#C89B3C] hover:brightness-110 text-[#141210] text-xs sm:text-sm tracking-wide shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              Continue to Website
            </button>
            <span className="text-[11px] text-[#A89984] tabular-nums">
              {secondsLeft > 0 ? `Closes automatically in ${secondsLeft}s` : 'Welcome!'}
            </span>
          </div>
        </div>

        {/* Bottom 10-Second Auto-Dismiss Progress Line */}
        <div className="w-full h-1 bg-[#2A2218]" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F7DF94] to-[#E5C158] origin-left"
            style={{
              width: barStarted ? '0%' : '100%',
              transitionProperty: 'width',
              transitionDuration: `${totalSeconds * 1000}ms`,
              transitionTimingFunction: 'linear',
            }}
          />
        </div>
      </div>
    </div>
  );
};
