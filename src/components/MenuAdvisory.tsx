import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import { StaggerCard } from './ScrollReveal';

interface MenuAdvisoryProps {
  currentLang: Language;
}

export const MenuAdvisory: React.FC<MenuAdvisoryProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="menu-help" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      <div className="bg-[#181613] rounded-3xl border border-[#332B1E] p-6 sm:p-10 lg:p-12 shadow-lg">
        {/* Top Header & Quote Row */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-[#2E271C]">
          <div className="max-w-3xl space-y-4">
            <span className="font-small-label inline-block text-[11px] uppercase tracking-widest text-[#E5C158]">
              {t.menuHelp.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-semibold text-[#F7F1E5] leading-tight">
              {t.menuHelp.titleMain}{' '}
              <em className="font-highlighted-heading text-[#E5C158]">
                {t.menuHelp.titleAccent}
              </em>
            </h2>

            {/* Auspicious Quote Box */}
            <div className="bg-[#141210] rounded-xl p-4 border border-[#332B1E]">
              <p className="font-serif italic text-xs sm:text-sm font-semibold text-[#F7F1E5] leading-relaxed">
                {t.menuHelp.quote}
              </p>
            </div>

            <p className="text-xs sm:text-[13px] text-[#D4C8B6] leading-relaxed">
              {t.menuHelp.desc}
            </p>
          </div>

          {/* Right Action Callouts */}
          <div className="lg:w-72 flex-shrink-0 flex flex-col gap-2.5 justify-center">
            {/* WhatsApp Menu Help */}
            <a
              href={CONTACTS.whatsappPrimary(
                "Hello Mr. Parvateesam, I need expert guidance for curating our event menu."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] hover:-translate-y-0.5 text-white text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{t.menuHelp.whatsappBtn}</span>
            </a>

            {/* Call: 7416122442 */}
            <a
              href={CONTACTS.primaryTelLink}
              className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] text-xs border border-[#D4AF37]/35 transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.menuHelp.callBtn}</span>
            </a>
          </div>
        </div>

        {/* 3 Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {/* Card 1 */}
          <StaggerCard index={0} className="h-full">
            <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/60 hover:-translate-y-1 transition-all duration-300">
              <h3 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                {t.menuHelp.card1Title}
              </h3>
              <p className="text-xs text-[#D4C8B6] leading-relaxed">
                {t.menuHelp.card1Desc}
              </p>
            </div>
          </StaggerCard>

          {/* Card 2 */}
          <StaggerCard index={1} className="h-full">
            <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/60 hover:-translate-y-1 transition-all duration-300">
              <h3 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                {t.menuHelp.card2Title}
              </h3>
              <p className="text-xs text-[#D4C8B6] leading-relaxed">
                {t.menuHelp.card2Desc}
              </p>
            </div>
          </StaggerCard>

          {/* Card 3 */}
          <StaggerCard index={2} className="h-full">
            <div className="h-full bg-[#1C1915] rounded-xl border border-[#332B1E] p-5 shadow-xs hover:border-[#D4AF37]/60 hover:-translate-y-1 transition-all duration-300">
              <h3 className="font-serif font-semibold text-base text-[#F7F1E5] mb-2">
                {t.menuHelp.card3Title}
              </h3>
              <p className="text-xs text-[#D4C8B6] leading-relaxed">
                {t.menuHelp.card3Desc}
              </p>
            </div>
          </StaggerCard>
        </div>
      </div>
    </section>
  );
};

