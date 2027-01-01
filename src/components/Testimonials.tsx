import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  ShieldCheck,
  MapPin,
  ThumbsUp,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { clientReviewsData, ClientReview, getLocalizedReview } from '../data/reviews';
import { Language, translations } from '../data/translations';
import { CONTACTS } from '../data/constants';

interface TestimonialsProps {
  currentLang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardsPerView, setCardsPerView] = useState<number>(3);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const filteredReviews = clientReviewsData;

  const visibleCount = Math.min(cardsPerView, Math.max(1, filteredReviews.length));
  const maxIndex = Math.max(0, filteredReviews.length - visibleCount);

  useEffect(() => {
    setCurrentIndex(0);
  }, [filteredReviews.length, cardsPerView]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrevSlide = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const diff = touchStartXRef.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          handleNextSlide();
        } else {
          handlePrevSlide();
        }
      }
      touchStartXRef.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span
          className="font-small-label inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#E5C158] mb-2"
          title="Verified Client Feedback & Testimonials"
        >
          <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
          <span>{t.testimonials.badge}</span>
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#F7F1E5] leading-tight">
          {t.testimonials.title}
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl mx-auto">
          {t.testimonials.sub}
        </p>

        {/* Aggregate Client Trust Banner (Click opens Google Reviews in new tab) */}
        <a
          href={CONTACTS.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 bg-[#1C1915] border border-[#332B1E] hover:border-[#D4AF37]/70 px-4 sm:px-5 py-3 rounded-2xl shadow-sm transition-colors max-w-full"
        >
          <div className="flex items-center gap-1.5" title="4.8 out of 5 Stars Average Rating from 68 Reviews">
            <span className="font-serif text-2xl font-bold text-[#E5C158] tabular-nums">4.8</span>
            <div className="flex items-center text-[#E5C158]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>

          <span className="text-[#4A3E2C] hidden sm:inline">•</span>

          <span className="text-xs font-semibold text-[#D4C8B6] hover:text-[#E5C158] transition-colors">
            68 Google Reviews · {t.testimonials.servedBanner}
          </span>
        </a>
      </div>

      {/* Reviews Carousel */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Client Experiences and Honest Reviews Carousel"
      >
        {/* Carousel Controls Bar */}
        {maxIndex > 0 && (
          <div className="mb-4 px-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#A89984] tabular-nums">
                {t.testimonials.showingWord} {currentIndex + 1}–{Math.min(currentIndex + visibleCount, filteredReviews.length)} {t.testimonials.ofWord} {filteredReviews.length} {t.testimonials.reviewsWord}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused(prev => !prev)}
                  className="p-2 rounded-full bg-[#1C1915] border border-[#332B1E] text-[#D4C8B6] hover:text-[#E5C158] hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
                  aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                  title={isPaused ? 'Resume carousel' : 'Pause carousel'}
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-all active:scale-95 shadow-sm cursor-pointer"
                  aria-label="Previous review"
                  title="Previous review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-all active:scale-95 shadow-sm cursor-pointer"
                  aria-label="Next review"
                  title="Next review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Auto-Advance Timer Bar */}
            <div className="h-[2px] w-full bg-[#2B2419] rounded-full overflow-hidden" aria-hidden="true">
              <div
                key={`${currentIndex}-${maxIndex}`}
                className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F7DF94] to-[#D4AF37] animate-carousel-progress"
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
              />
            </div>
          </div>
        )}

        {/* Carousel Viewport & Sliding Track */}
        <div className="overflow-hidden w-full py-1">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {filteredReviews.map((rawRev: ClientReview) => {
              const rev = getLocalizedReview(rawRev, currentLang);
              return (
              <div
                key={rev.id}
                className="px-1.5 sm:px-2.5 flex-shrink-0 min-w-0"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <div
                  title={`${rev.author}: "${rev.headline}"`}
                  className="h-full bg-[#1C1915] rounded-2xl border border-[#332B1E] p-5 sm:p-6 shadow-sm hover:border-[#D4AF37]/75 hover:-translate-y-1 hover:shadow-[0_16px_34px_-14px_rgba(212,175,55,0.25)] transition-all duration-300 flex flex-col justify-between min-w-0"
                >
                  <div className="min-w-0">
                    {/* Review Card Header */}
                    <div className="flex items-start justify-between gap-2.5 pb-3 border-b border-[#2E271C]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full ${rev.avatarBg} text-white flex items-center justify-center font-bold text-xs shadow-xs flex-shrink-0 border border-[#D4AF37]/40`}
                          title={`Reviewer: ${rev.author}`}
                        >
                          {rev.authorInitials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif font-semibold text-sm text-[#F7F1E5] leading-tight break-words">
                            {rev.author}
                          </h3>
                          <div className="flex items-center gap-1 text-[11px] text-[#A89984] mt-0.5 min-w-0">
                            <MapPin className="w-3 h-3 text-[#D4AF37] shrink-0" />
                            <span className="truncate">{rev.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Star Rating */}
                      <div
                        className="flex items-center gap-1 text-[#E5C158] flex-shrink-0 pt-0.5"
                        title={`${rev.rating} out of 5 stars`}
                      >
                        <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                        <span className="font-small-label text-xs tabular-nums">{rev.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Event Occasion & Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 pb-2 text-[11px]">
                      <span className="font-small-label text-[#E5C158] flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#D4AF37]" />
                        <span>{rev.event}</span>
                      </span>
                      <span className="text-[#A89984]">{rev.timeAgo}</span>
                    </div>

                    {/* Review Headline */}
                    <h4 className="font-serif font-semibold text-sm sm:text-base text-[#F7F1E5] mt-2 mb-2 leading-snug">
                      "{rev.headline}"
                    </h4>

                    {/* Full Review Text */}
                    <p className="text-xs text-[#D4C8B6] leading-relaxed whitespace-normal break-words">
                      {rev.text}
                    </p>
                  </div>

                  {/* Bottom: Highlighted Specialties & Helpful Counter */}
                  <div className="mt-5 pt-3 border-t border-[#2E271C] space-y-3">
                    {rev.highlightedDishes.length > 0 && (
                      <div className="text-[11px] text-[#C9BEB0] leading-relaxed">
                        <span className="text-[#A89984] font-semibold mr-1">{t.testimonials.praisedLabel}</span>
                        {rev.highlightedDishes.join(' · ')}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-[#A89984] pt-1">
                      <span className="flex items-center gap-1 text-[#6EE7B7] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#6EE7B7]" />
                        <span>{t.testimonials.verifiedLabel}</span>
                      </span>

                      <span className="flex items-center gap-1 tabular-nums" title={`${rev.helpfulCount} people found this review helpful`}>
                        <ThumbsUp className="w-3 h-3 text-[#A89984]" />
                        <span>{t.testimonials.helpfulLabel} ({rev.helpfulCount})</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        {maxIndex > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 max-w-full px-2">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                aria-label={`Go to review slide ${dotIdx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === dotIdx
                    ? 'w-7 bg-[#D4AF37]'
                    : 'w-2 bg-[#3B3224] hover:bg-[#D4AF37]/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
