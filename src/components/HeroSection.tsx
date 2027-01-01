import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, Star, Award, Package } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { AnimatedCounter } from './AnimatedCounter';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import traditionalFeastFallbackImg from '../assets/images/hero_traditional_feast_dining_1797594000449.jpg';

interface HeroSectionProps {
  currentLang: Language;
  onPlanBudgetClick: () => void;
}

const PACKAGING_CTA_LABEL: Record<Language, string> = {
  en: 'Packaging Food Menu',
  te: 'ప్యాకేజింగ్ ఫుడ్ మెనూ',
  hi: 'पैकेजिंग फूड मेन्यू',
  ta: 'பேக்கேஜிங் உணவு மெனு',
  ml: 'പാക്കേജിംഗ് ഫുഡ് മെനു',
  kn: 'ಪ್ಯಾಕೇಜಿಂಗ್ ಫುಡ್ ಮೆನು',
};

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLang, onPlanBudgetClick }) => {
  const t = translations[currentLang];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stallTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef<boolean>(false);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [videoUnavailable, setVideoUnavailable] = useState<boolean>(false);

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  }, []);

  const attemptPlayVideo = useCallback(async () => {
    const videoEl = videoRef.current;
    if (!videoEl || !navigator.onLine) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || userPausedRef.current) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    try {
      await videoEl.play();
    } catch {
      // Autoplay may be blocked by browser policies
    }
  }, []);

  const retryVideoLoad = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOnline(false);
      setVideoUnavailable(true);
      return;
    }

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 4500);
      const res = await fetch('/assets/hero_feast_bg.mp4', {
        method: 'HEAD',
        cache: 'no-store',
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);

      if (res.ok) {
        setIsOnline(true);
        setVideoUnavailable(false);
        setVideoReady(false);
        const videoEl = videoRef.current;
        if (videoEl) {
          videoEl.load();
          attemptPlayVideo();
        }
      }
    } catch {
      setVideoUnavailable(true);
    }
  }, [attemptPlayVideo]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      retryVideoLoad();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setVideoUnavailable(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearStallTimer();
    };
  }, [clearStallTimer, retryVideoLoad]);

  // Periodically check connection recovery when showing the offline/stall fallback image
  useEffect(() => {
    if (!videoUnavailable) return;

    const intervalId = window.setInterval(() => {
      if (typeof navigator !== 'undefined' && navigator.onLine) {
        retryVideoLoad();
      }
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, [videoUnavailable, retryVideoLoad]);

  // Initial autoplay check
  useEffect(() => {
    if (!isOnline || videoUnavailable) return;
    attemptPlayVideo();
  }, [isOnline, videoUnavailable, attemptPlayVideo]);

  const handleToggleBackgroundVideo = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !isOnline || videoUnavailable) return;

    if (videoEl.paused || videoEl.ended) {
      userPausedRef.current = false;
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      if (videoEl.readyState === 0) {
        videoEl.load();
      }
      videoEl.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      videoEl.pause();
    }
  };

  const handleVideoWaitingOrStalled = () => {
    if (userPausedRef.current) return;
    if (!navigator.onLine) {
      setIsOnline(false);
      setVideoUnavailable(true);
      return;
    }
    clearStallTimer();
    stallTimerRef.current = window.setTimeout(() => {
      if (
        !navigator.onLine ||
        (videoRef.current && videoRef.current.readyState < 3 && !videoRef.current.paused)
      ) {
        setVideoUnavailable(true);
      }
    }, 3500);
  };

  const showFallbackImage = !isOnline || videoUnavailable || !videoReady;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#11100E] border-b border-[#2E271C]/60"
    >
      {/* Subtle Burnished Gold Ambient Glow */}
      <div className="absolute -top-6 left-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none z-0 animate-orb-drift" />
      <div className="absolute bottom-0 right-1/4 w-[24rem] h-[24rem] bg-[#C89B3C]/6 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto py-10 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Side: Hero Text & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 sm:space-y-6 min-w-0">
            {/* Established Line */}
            <div className="animate-hero-fade-1 font-small-label inline-flex items-center gap-2 text-[#F7DF94] text-xs tracking-wider uppercase">
              <Award className="w-4 h-4 text-[#E5C158] flex-shrink-0" />
              <span>{t.hero.estBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-hero-fade-2 font-display-lg text-display-lg text-[#F7F1E5] tracking-tight">
              {t.hero.titlePart1}{' '}
              <span className="font-highlighted-heading text-[#E5C158] italic">{t.hero.titleHighlight}</span>{' '}
              {t.hero.titlePart2}
            </h1>

            {/* Description */}
            <div className="animate-hero-fade-3 space-y-3 text-base sm:text-lg text-[#EDE4D3] leading-relaxed">
              {t.hero.desc
                .split(/\n\s*\n/)
                .map(p => p.trim())
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {/* CTA Action Buttons */}
            <div className="animate-hero-fade-4 flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={onPlanBudgetClick}
                className="font-btn btn-gold-shimmer inline-flex items-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] text-sm sm:text-base tracking-wide shadow-lg shadow-[#D4AF37]/25 transition-all active:scale-[0.98] cursor-pointer group"
              >
                <Calendar className="w-5 h-5 text-[#141210] group-hover:rotate-6 transition-transform shrink-0" />
                <span>{t.hero.planBudget}</span>
              </button>

              <a
                href={CONTACTS.whatsappPrimary()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-btn inline-flex items-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-lg bg-[#1E5838] hover:bg-[#256D47] hover:-translate-y-0.5 text-white border border-[#2E7D52]/70 text-sm sm:text-base tracking-wide shadow-md transition-all active:scale-[0.98] cursor-pointer group"
              >
                <WhatsAppIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform shrink-0" />
                <span>{t.hero.whatsappDirect}</span>
              </a>

              <a
                href="/?page=worldwide-menu"
                className="font-btn inline-flex items-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-lg bg-[#1C1915] hover:bg-[#26211A] hover:-translate-y-0.5 text-[#F7DF94] border border-[#D4AF37]/60 hover:border-[#E5C158] text-sm sm:text-base tracking-wide shadow-md transition-all active:scale-[0.98] cursor-pointer group"
              >
                <Package className="w-5 h-5 text-[#E5C158] group-hover:scale-110 transition-transform shrink-0" />
                <span>{PACKAGING_CTA_LABEL[currentLang]}</span>
              </a>
            </div>

            {/* Client Reviews Link */}
            <div className="animate-hero-fade-4">
              <a
                href={CONTACTS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F7DF94] hover:underline cursor-pointer group"
              >
                <Star className="w-4 h-4 fill-current text-[#E5C158] group-hover:rotate-12 transition-transform shrink-0" />
                <span>{t.hero.reviewsLink}</span>
              </a>
            </div>

            {/* 4 Stat / Trust Pillars */}
            <div className="animate-hero-fade-5 pt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 border-t border-[#D4AF37]/25">
              {/* Stat 1 */}
              <div
                className="bg-[#181511]/90 border border-[#D4AF37]/25 rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statYears}: ${t.hero.statYearsSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-semibold text-[#E5C158] leading-tight tabular-nums">
                  {currentLang === 'en' ? <AnimatedCounter target={27} suffix="+" /> : t.hero.statYears}
                </span>
                <span className="font-small-label block text-[9.5px] sm:text-[10px] text-[#D4C8B6] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statYearsSub}
                </span>
              </div>

              {/* Stat 2: 15,000+ Occasions */}
              <div
                className="bg-[#181511]/90 border border-[#D4AF37]/25 rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statOccasions}: ${t.hero.statOccasionsSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-semibold text-[#E5C158] leading-tight tabular-nums">
                  {currentLang === 'en' ? <AnimatedCounter target={15000} suffix="+" formatLocale /> : t.hero.statOccasions}
                </span>
                <span className="font-small-label block text-[9.5px] sm:text-[10px] text-[#D4C8B6] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statOccasionsSub}
                </span>
              </div>

              {/* Stat 3: FSSAI */}
              <div
                className="bg-[#181511]/90 border border-[#D4AF37]/25 rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statFssai}: ${t.hero.statFssaiSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-semibold text-[#E5C158] leading-tight">
                  {t.hero.statFssai}
                </span>
                <span className="font-small-label block text-[9.5px] sm:text-[10px] text-[#D4C8B6] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statFssaiSub}
                </span>
              </div>

              {/* Stat 4: Worldwide Export */}
              <div
                className="bg-[#181511]/90 border border-[#D4AF37]/25 rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statExport}: ${t.hero.statExportSub}`}
              >
                <span className="block font-serif text-base sm:text-lg md:text-[17px] lg:text-[18px] xl:text-[20px] font-semibold text-[#E5C158] leading-tight tracking-tight">
                  {t.hero.statExport}
                </span>
                <span className="font-small-label block text-[9.5px] sm:text-[10px] text-[#D4C8B6] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statExportSub}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Clean Separate Square Video / Offline Feast Fallback (Zero Text Overlay) */}
          <div className="lg:col-span-6 flex items-center justify-center min-w-0 animate-hero-card">
            <div
              onClick={handleToggleBackgroundVideo}
              title="Click video to play or pause"
              className="relative w-full max-w-[540px] sm:max-w-[580px] lg:max-w-[620px] aspect-square rounded-2xl overflow-hidden bg-[#181511] border border-[#D4AF37]/35 shadow-2xl shadow-black/50 cursor-pointer"
            >
              <img
                src={traditionalFeastFallbackImg}
                alt="Traditional South Indian banana leaf feast served to guests in traditional attire"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                  showFallbackImage ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {isOnline && !videoUnavailable && (
                <video
                  ref={videoRef}
                  src="/assets/hero_feast_bg.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onLoadedData={() => {
                    clearStallTimer();
                    setVideoReady(true);
                  }}
                  onCanPlay={() => {
                    clearStallTimer();
                    setVideoReady(true);
                    setVideoUnavailable(false);
                  }}
                  onPlaying={() => {
                    clearStallTimer();
                    setVideoReady(true);
                    setVideoUnavailable(false);
                  }}
                  onWaiting={handleVideoWaitingOrStalled}
                  onStalled={handleVideoWaitingOrStalled}
                  onError={() => {
                    clearStallTimer();
                    setVideoUnavailable(true);
                  }}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                    videoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
