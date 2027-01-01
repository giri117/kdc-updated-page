import React, { useState, useEffect } from 'react';
import { Calendar, Phone, ArrowUp, Package } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

const PACKAGING_BTN_LABEL: Record<Language, string> = {
  en: 'View our Products and Parcel menu',
  te: 'మా ఉత్పత్తులు & పార్శిల్ మెనూ చూడండి',
  hi: 'हमारे उत्पाद व पार्सल मेन्यू देखें',
  ta: 'எங்கள் தயாரிப்புகள் & பார்சல் மெனு',
  ml: 'ഞങ്ങളുടെ ഉൽപ്പന്നങ്ങളും പാഴ്സൽ മെനുവും കാണുക',
  kn: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು & ಪಾರ್ಸೆಲ್ ಮೆನು ನೋಡಿ',
};

interface FloatingActionsProps {
  currentLang: Language;
  onQuoteClick: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ currentLang, onQuoteClick }) => {
  const t = translations[currentLang].floating;
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const bannerEl = document.getElementById('reserve-dates-banner');
      if (bannerEl) {
        const rect = bannerEl.getBoundingClientRect();
        // Banner occupies the bottom region: collapse duplicate Call/WhatsApp pills so banner buttons stay unobstructed
        setBannerVisible(rect.top < window.innerHeight - 60 && rect.bottom > 0);
      } else {
        setBannerVisible(false);
      }

      const footerEl = document.getElementById('site-footer');
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        // Lift the compact floating bar neatly above the footer bar
        setFooterVisible(fRect.top < window.innerHeight);
      } else {
        setFooterVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const positionClass = footerVisible
    ? 'bottom-[144px] sm:bottom-[112px] right-4 sm:right-6 flex-row flex-wrap justify-end items-center gap-2'
    : bannerVisible
      ? 'bottom-[76px] sm:bottom-[80px] right-4 sm:right-6 flex-row flex-wrap justify-end items-center gap-2'
      : 'bottom-[76px] sm:bottom-[80px] right-4 sm:right-6 flex-col items-end gap-2 sm:gap-2.5';

  return (
    <div
      className={`fixed z-40 flex transition-all duration-300 ${positionClass}`}
    >
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={e => {
            e.currentTarget.blur();
            scrollToTop();
          }}
          className="p-2 sm:p-2.5 rounded-full bg-[#1C1915]/95 hover:bg-[#24211D] text-[#E5C158] shadow-md border border-[#D4AF37]/40 transition-transform hover:scale-110 active:scale-95 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      )}

      {/* Quick Direct Call & WhatsApp Buttons (hidden while ReserveDatesBanner displays full CTAs so nothing overlaps) */}
      {!bannerVisible && (
        <>
          <a
            href={CONTACTS.primaryTelLink}
            className="font-btn hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-full bg-[#1C1915] hover:bg-[#26211A] text-[#E5C158] border border-[#D4AF37]/50 shadow-lg text-xs transition-transform hover:scale-105 active:scale-95 outline-none focus:outline-none focus-visible:outline-none"
            title="Direct Hotline: 7416122442"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>7416122442</span>
          </a>

          <a
            href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I would like to inquire about event catering.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-btn flex items-center gap-2 p-2 sm:py-2 sm:px-3.5 rounded-full bg-[#256D47] hover:bg-[#1E5838] text-white border border-[#34D399]/30 shadow-lg text-xs transition-transform hover:scale-105 active:scale-95 outline-none focus:outline-none focus-visible:outline-none"
            title="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span className="hidden sm:inline">{t.whatsapp}</span>
          </a>
        </>
      )}

      {/* Live Persistent Get Event Quote Button */}
      <button
        onClick={e => {
          e.currentTarget.blur();
          onQuoteClick();
        }}
        className="font-btn relative flex items-center gap-1.5 sm:gap-2.5 py-2 sm:py-3 px-3.5 sm:px-5 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#E5C158] to-[#C89B3C] hover:brightness-110 text-[#141210] text-[11px] sm:text-sm tracking-wide border border-[#F7DF94]/70 transition-transform hover:scale-105 active:scale-95 group cursor-pointer animate-live-quote outline-none focus:outline-none focus-visible:outline-none"
        title="Get Event Quote & Budget Plan"
      >
        <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#141210] opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#141210]" />
        </span>
        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#141210] group-hover:rotate-12 transition-transform" />
        <span>{t.quoteBtn}</span>
      </button>

      {/* Worldwide Packaging Food Button directly below Get Quote */}
      <a
        href="/?page=worldwide-menu"
        className="font-btn flex items-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full bg-[#1C1915]/95 hover:bg-[#26211A] text-[#F7DF94] border border-[#D4AF37]/60 hover:border-[#E5C158] shadow-lg text-[11px] sm:text-xs tracking-wide transition-transform hover:scale-105 active:scale-95 outline-none focus:outline-none focus-visible:outline-none whitespace-nowrap"
        title="Worldwide Packaging Food Menu"
      >
        <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5C158] shrink-0" />
        <span>{PACKAGING_BTN_LABEL[currentLang]}</span>
      </a>
    </div>
  );
};
