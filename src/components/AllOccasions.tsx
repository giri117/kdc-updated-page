import React from 'react';
import { occasionsList, getLocalizedOccasion } from '../data/specialities';
import { Language, translations } from '../data/translations';
import { StaggerCard } from './ScrollReveal';

interface AllOccasionsProps {
  currentLang: Language;
  onSelectOccasion: (occasionTitle: string) => void;
}

export const AllOccasions: React.FC<AllOccasionsProps> = ({ currentLang, onSelectOccasion }) => {
  const t = translations[currentLang];

  return (
    <section id="occasions" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="font-small-label inline-block text-[11px] uppercase tracking-widest text-[#E5C158] mb-2">
          {t.occasions.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#F7F1E5] leading-tight">
          {t.occasions.title}
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl mx-auto">
          {t.occasions.sub}
        </p>
      </div>

      {/* Occasions Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {occasionsList.map((rawOcc, idx) => {
          const occ = getLocalizedOccasion(rawOcc, currentLang);
          return (
            <StaggerCard key={occ.id} index={idx} className="h-full">
              <div
                onClick={() => onSelectOccasion(rawOcc.title)}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectOccasion(rawOcc.title);
                  }
                }}
                title={`${occ.title} (${occ.guests}): ${occ.desc}`}
                className="h-full bg-[#1C1915] rounded-2xl border border-[#332B1E] overflow-hidden shadow-sm hover:border-[#D4AF37]/75 hover:-translate-y-1.5 hover:shadow-[0_16px_34px_-14px_rgba(212,175,55,0.25)] transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* Bespoke Occasion Visual */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0D0B] border-b border-[#2E271C]">
                    <img
                      src={occ.image}
                      alt={occ.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1C1915] via-[#1C1915]/35 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="font-small-label text-[11px] uppercase tracking-wider text-[#E5C158] tabular-nums">
                        {occ.guests}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-[#F7F1E5] group-hover:text-[#E5C158] transition-colors leading-snug">
                      <span className="text-[#E5C158] tabular-nums">{String(idx + 1).padStart(2, '0')} · </span>
                      {occ.title}
                    </h3>

                    <p className="mt-2.5 text-xs text-[#D4C8B6] leading-relaxed">
                      {occ.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-[#2E271C] mx-6 mb-1 px-0 flex items-center justify-between text-xs text-[#E5C158] group-hover:underline">
                  <span className="font-btn">{t.occasions.planBtn}</span>
                  <span className="inline-block transform group-hover:translate-x-1.5 transition-transform duration-300 font-btn">→</span>
                </div>
              </div>
            </StaggerCard>
          );
        })}
      </div>
    </section>
  );
};
