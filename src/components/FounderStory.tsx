import React from 'react';
import { Phone, Star, ShieldCheck, Award } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { AnimatedCounter } from './AnimatedCounter';
import { StaggerCard } from './ScrollReveal';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FounderStoryProps {
  currentLang: Language;
}

export const FounderStory: React.FC<FounderStoryProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="founder-story" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Section Header */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <span className="font-small-label inline-block text-xs uppercase tracking-widest text-[#E5C158] mb-2">
          {t.founder.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#F7F1E5] leading-tight">
          {t.founder.title}
        </h2>
        <div className="mt-6 max-w-3xl mx-auto text-left bg-[#181511]/90 border border-[#D4AF37]/25 rounded-2xl p-5 sm:p-7 space-y-4 shadow-md">
          {t.founder.storyPara1.split(/\n\s*\n/).map((para, i) => (
            <p key={`p1-${i}`} className="text-sm sm:text-base text-[#D4C8B6] leading-relaxed">
              {para}
            </p>
          ))}
          <div className="space-y-2 pt-1">
            <p className="text-sm sm:text-base font-medium text-[#E5C158] leading-relaxed">
              {t.founder.storyPillarsLead}
            </p>
            <ul className="space-y-1.5 pl-1 text-sm sm:text-[15px] text-[#F7F1E5] leading-relaxed">
              {t.founder.storyPillars.map((pillar, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#D4AF37] font-bold mt-0.5 shrink-0" aria-hidden="true">•</span>
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
          {t.founder.storyPara2.split(/\n\s*\n/).map((para, i) => (
            <p key={`p2-${i}`} className="text-sm sm:text-base text-[#D4C8B6] leading-relaxed pt-1">
              {para}
            </p>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Visionary Craftsman Profile Card */}
        <div className="lg:col-span-5 bg-[#1C1915] rounded-2xl border border-[#332B1E] p-6 sm:p-8 shadow-md relative overflow-hidden hover:border-[#D4AF37]/50 transition-colors duration-300">
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#D4AF37]/12 rounded-full blur-2xl pointer-events-none animate-orb-drift" />

          {/* Profile Header with Official Gold Emblem Logo */}
          <div className="flex items-center gap-4 pb-6 border-b border-[#2E271C] group">
            <BrandLogo size="lg" />
            <div>
              <span className="font-small-label text-[10px] uppercase tracking-wider text-[#E5C158]">
                {t.founder.visionary}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F7F1E5]">
                {t.founder.founderName}
              </h3>
              <p className="text-xs text-[#A89984] mt-0.5">
                {t.founder.founderSub}
              </p>
            </div>
          </div>

          {/* Civic Felicitations Card */}
          <div className="mt-6 bg-[#141210] border border-[#332B1E] hover:border-[#D4AF37]/45 transition-colors rounded-xl p-4" title={t.founder.civicDesc}>
            <div className="flex items-center gap-2 text-[#E5C158] font-serif font-semibold text-sm mb-1.5">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.founder.civicTitle}</span>
            </div>
            <p className="text-xs text-[#D4C8B6] leading-relaxed">
              {t.founder.civicDesc}
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-[#141210] border border-[#332B1E] hover:border-[#D4AF37]/50 transition-all duration-300 hover:-translate-y-0.5 rounded-xl p-3 text-center" title="27+ Years of Excellence">
              <span className="block font-serif text-2xl font-semibold text-[#E5C158] tabular-nums">
                <AnimatedCounter target={27} suffix="+" />
              </span>
              <span className="font-small-label text-[11px] text-[#A89984] uppercase">{t.founder.yearsPurity}</span>
            </div>
            <div className="bg-[#141210] border border-[#332B1E] hover:border-[#D4AF37]/50 transition-all duration-300 hover:-translate-y-0.5 rounded-xl p-3 text-center" title="Thousands of grand auspicious celebrations and wedding banquets delivered">
              <span className="block font-serif text-2xl font-semibold text-[#E5C158] tabular-nums">
                <AnimatedCounter target={15000} suffix="+" formatLocale />
              </span>
              <span className="font-small-label text-[11px] text-[#A89984] uppercase">{t.founder.megaFeasts}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-3">
            <a
              href={CONTACTS.primaryTelLink}
              className="font-btn btn-gold-shimmer w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] text-sm transition-all shadow-sm active:scale-[0.98] cursor-pointer"
              title="Speak directly with Mr. Parvateesam Viswanadhuni: 7416122442"
            >
              <Phone className="w-4 h-4" />
              <span>{t.founder.speakBtn}</span>
            </a>

            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] text-xs border border-[#D4AF37]/35 transition-colors cursor-pointer"
              title="Read our clients reviews (4.8 rating · 68 reviews)"
            >
              <Star className="w-4 h-4 fill-current text-[#E5C158]" />
              <span>{t.founder.reviewsBtn}</span>
            </a>
          </div>
        </div>

        {/* Right Column: 4 Culinary Pillars + FSSAI Certified Banner */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Self-Prepared Masalas */}
            <StaggerCard index={0} className="h-full">
              <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/65 hover:-translate-y-1 hover:shadow-[0_12px_26px_-12px_rgba(212,175,55,0.22)] transition-all duration-300">
                <h4 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                  {t.founder.masalaTitle}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#D4C8B6] leading-relaxed">
                  {t.founder.masalaDesc}
                </p>
              </div>
            </StaggerCard>

            {/* Card 2: Sun-Dried Pounded Guntur Chillies */}
            <StaggerCard index={1} className="h-full">
              <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/65 hover:-translate-y-1 hover:shadow-[0_12px_26px_-12px_rgba(212,175,55,0.22)] transition-all duration-300">
                <h4 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                  {t.founder.chilliesTitle}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#D4C8B6] leading-relaxed">
                  {t.founder.chilliesDesc}
                </p>
              </div>
            </StaggerCard>

            {/* Card 3: 100% Authenticated Pure Ghee */}
            <StaggerCard index={2} className="h-full">
              <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/65 hover:-translate-y-1 hover:shadow-[0_12px_26px_-12px_rgba(212,175,55,0.22)] transition-all duration-300">
                <h4 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                  {t.founder.gheeTitle}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#D4C8B6] leading-relaxed">
                  {t.founder.gheeDesc}
                </p>
              </div>
            </StaggerCard>

            {/* Card 4: Honest Medium-Class Pricing */}
            <StaggerCard index={3} className="h-full">
              <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/65 hover:-translate-y-1 hover:shadow-[0_12px_26px_-12px_rgba(212,175,55,0.22)] transition-all duration-300">
                <h4 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                  {t.founder.pricingTitle}
                </h4>
                <p className="text-xs sm:text-[13px] text-[#D4C8B6] leading-relaxed">
                  {t.founder.pricingDesc}
                </p>
              </div>
            </StaggerCard>
          </div>

          {/* FSSAI Licensed & Certified Kitchen Banner */}
          <StaggerCard index={4}>
            <div className="bg-[#16211B] rounded-xl border border-[#2E7D52]/60 hover:border-[#34D399]/70 transition-colors p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#1B3A29] text-[#6EE7B7] flex items-center justify-center flex-shrink-0 border border-[#2E7D52]/60">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-serif font-semibold text-base text-[#6EE7B7]">
                    {t.founder.fssaiTitle}
                  </h4>
                  <span className="font-small-label text-[11px] uppercase tracking-wider text-[#A7F3D0]">
                    {t.founder.govtApproved}
                  </span>
                </div>
                {t.founder.fssaiDesc.split(/\n\s*\n/).map((part, i, arr) => (
                  <p
                    key={i}
                    className={
                      arr.length > 1 && i === 0
                        ? 'text-xs sm:text-sm font-semibold text-[#A7F3D0] mt-1 leading-snug'
                        : 'text-xs sm:text-[13px] text-[#D4C8B6] mt-1 leading-relaxed'
                    }
                  >
                    {part}
                  </p>
                ))}
              </div>
            </div>
          </StaggerCard>
        </div>
      </div>
    </section>
  );
};

