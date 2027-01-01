import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FAQSectionProps {
  currentLang: Language;
  onNavigateToQuote: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  currentLang,
  onNavigateToQuote,
}) => {
  const t = translations[currentLang].faq;
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const allExpanded = openIndices.length === t.items.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(t.items.map((_, idx) => idx));
    }
  };

  return (
    <section
      id="faq-section"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-36"
      aria-labelledby="faq-heading"
    >
      {/* Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="font-small-label inline-block text-[11px] uppercase tracking-widest text-[#E5C158] mb-2">
          {t.badge}
        </span>
        <h2
          id="faq-heading"
          className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#F7F1E5] leading-tight text-balance"
        >
          {t.title}
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl mx-auto">
          {t.sub}
        </p>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={handleToggleAll}
            className="text-xs font-semibold text-[#E5C158] hover:text-[#F7DF94] underline underline-offset-4 decoration-[#D4AF37]/60 cursor-pointer transition-colors"
          >
            {allExpanded ? t.collapseAll : t.expandAll}
          </button>
        </div>
      </div>

      {/* Accordion Container */}
      <div className="bg-[#1C1915] rounded-2xl border border-[#332B1E] divide-y divide-[#2E271C] shadow-md overflow-hidden">
        {t.items.map((item, idx) => {
          const isOpen = openIndices.includes(idx);
          const numLabel = String(idx + 1).padStart(2, '0');

          return (
            <div key={idx} className="transition-colors duration-200 hover:bg-[#211D17]/70">
              <button
                type="button"
                onClick={() => toggleIndex(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${idx}`}
                id={`faq-trigger-${idx}`}
                className="w-full px-5 sm:px-7 py-5 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 focus-visible:ring-inset"
              >
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="font-small-label text-xs text-[#D4AF37] tabular-nums shrink-0">
                    {numLabel}.
                  </span>
                  <span
                    className={`font-section-heading text-base sm:text-lg leading-snug transition-colors ${
                      isOpen ? 'text-[#E5C158]' : 'text-[#F7F1E5]'
                    }`}
                  >
                    {item.question}
                  </span>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-[#E5C158] shrink-0 mt-0.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${idx}`}
                  className="px-5 sm:px-7 pb-5 pl-12 sm:pl-14"
                >
                  <p className="text-sm sm:text-[15px] text-[#D4C8B6] leading-relaxed">
                    {item.answer}
                  </p>
                  {item.hasQuoteLink && (
                    <button
                      type="button"
                      onClick={onNavigateToQuote}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#E5C158] hover:text-[#F7DF94] underline underline-offset-4 cursor-pointer transition-colors"
                    >
                      <span>{t.quoteLinkLabel}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom 24x7 Callout */}
      <div className="mt-8 bg-[#181511] rounded-2xl border border-[#D4AF37]/40 px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="text-center md:text-left space-y-1">
          {t.bottomPrompt.split(/\n\s*\n/).map((line, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? 'font-serif text-base sm:text-lg font-bold text-[#F7F1E5] leading-snug'
                  : 'text-xs sm:text-sm text-[#D4C8B6] leading-relaxed'
              }
            >
              {line}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0 max-w-full">
          <a
            href={CONTACTS.primaryTelLink}
            className="font-btn btn-gold-shimmer inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] text-xs sm:text-sm whitespace-nowrap shrink-0 shadow-sm transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#141210]" />
            <span>{t.callNowBtn}</span>
          </a>

          <a
            href={CONTACTS.dispatchTelLink}
            className="font-btn inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] text-xs sm:text-sm border border-[#D4AF37]/35 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.altCallBtn}</span>
          </a>

          <a
            href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I have a question about catering.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-btn inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>{t.whatsappBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
