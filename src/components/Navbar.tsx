import React, { useState, useEffect, useRef } from 'react';
import { Globe, Menu, X, Calendar, ChevronDown, Check } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';
import { BrandLogo } from './BrandLogo';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface NavbarProps {
  currentLang: Language;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

const LANGUAGE_OPTIONS: { code: Language; shortLabel: string; fullLabel: string }[] = [
  { code: 'en', shortLabel: 'EN', fullLabel: 'English' },
  { code: 'te', shortLabel: 'తెలుగు', fullLabel: 'తెలుగు (Telugu)' },
  { code: 'hi', shortLabel: 'हिंदी', fullLabel: 'हिंदी (Hindi)' },
  { code: 'ta', shortLabel: 'தமிழ்', fullLabel: 'தமிழ் (Tamil)' },
  { code: 'ml', shortLabel: 'മലയാളം', fullLabel: 'മലയാളം (Malayalam)' },
  { code: 'kn', shortLabel: 'ಕನ್ನಡ', fullLabel: 'ಕನ್ನಡ (Kannada)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  activeSection,
  onLanguageChange,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const moreDropdownRef = useRef<HTMLLIElement | null>(null);
  const desktopLangRef = useRef<HTMLDivElement | null>(null);
  const mobileLangRef = useRef<HTMLDivElement | null>(null);

  const t = translations[currentLang];
  const currentLangOption =
    LANGUAGE_OPTIONS.find(opt => opt.code === currentLang) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(target)) {
        setMoreDropdownOpen(false);
      }
      const insideDesktopLang =
        desktopLangRef.current && desktopLangRef.current.contains(target);
      const insideMobileLang =
        mobileLangRef.current && mobileLangRef.current.contains(target);
      if (!insideDesktopLang && !insideMobileLang) {
        setLangDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreDropdownOpen(false);
        setLangDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (sectionId: string, e?: React.MouseEvent<HTMLElement>) => {
    e?.currentTarget.blur();
    onNavigate(sectionId);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  const handleSelectLanguage = (lang: Language) => {
    onLanguageChange(lang);
    setLangDropdownOpen(false);
  };

  const isQuoteActive = activeSection === 'quote-section';
  const isHomeActive = activeSection === 'hero';
  const isEthosActive = activeSection === 'our-ethos';
  const isMenuListActive = activeSection === 'menu-list';
  const isExportActive = activeSection === 'worldwide-export';
  const isTestimonialsActive = activeSection === 'testimonials';
  const isOccasionsActive = activeSection === 'occasions';
  const isFounderActive = activeSection === 'founder-story';
  const isFaqActive = activeSection === 'faq-section';
  const isMoreActive = isEthosActive || isTestimonialsActive || isFounderActive;

  const getNavLinkClass = (isActive: boolean) =>
    `font-nav text-[12px] xl:text-[13px] transition-colors relative py-1 whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 decoration-2 outline-none focus:outline-none focus-visible:outline-none ${
      isActive
        ? 'text-[#F7DF94] underline decoration-[#D4AF37]'
        : 'text-[#D4C8B6] hover:text-[#F7DF94] hover:underline hover:decoration-[#D4AF37]/75'
    }`;

  const getMobileNavLinkClass = (isActive: boolean) =>
    `font-nav block w-full text-left py-2.5 border-b border-[#2B2419] text-sm transition-colors cursor-pointer underline-offset-4 decoration-2 outline-none focus:outline-none focus-visible:outline-none ${
      isActive
        ? 'text-[#F7DF94] underline decoration-[#D4AF37]'
        : 'text-[#D4C8B6] hover:text-[#F7DF94] hover:underline hover:decoration-[#D4AF37]/75'
    }`;

  return (
    <header className="w-full bg-[#141210]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#D4AF37]/25 shadow-md">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
        {/* Brand Logo + Business Name & Tagline (Hovering icon OR text triggers icon rays) */}
        <button
          type="button"
          onClick={e => handleNavClick('hero', e)}
          className="flex items-center gap-2.5 sm:gap-3 text-left group outline-none focus:outline-none focus-visible:outline-none cursor-pointer min-w-0 flex-1 lg:flex-none lg:shrink-0"
        >
          <BrandLogo
            size="md"
            className="shrink-0"
          />
          <div className="min-w-0">
            <span className="font-brand-name text-base sm:text-xl lg:text-[21px] text-[#E5C158] tracking-tight leading-tight block truncate lg:whitespace-nowrap">
              {t.brand.name}
            </span>
            <p className="font-small-label text-[9.5px] sm:text-[10.5px] tracking-[0.14em] uppercase text-[#C9BEB0] mt-0.5 truncate lg:whitespace-nowrap">
              {t.brand.founderLine}
            </p>
          </div>
        </button>

        {/* Desktop Nav Items + More Dropdown + Language Dropdown + Action Buttons */}
        <nav
          className="hidden lg:flex items-center gap-3 xl:gap-4"
          aria-label="Main navigation"
        >
          <ul className="flex items-center gap-3 xl:gap-4 list-none m-0 p-0">
            {/* 1. Home */}
            <li className="shrink-0">
              <button
                type="button"
                onClick={e => handleNavClick('hero', e)}
                className={getNavLinkClass(isHomeActive)}
              >
                {t.nav.home}
              </button>
            </li>

            {/* 2. Menu */}
            <li className="shrink-0">
              <button
                type="button"
                onClick={e => handleNavClick('menu-list', e)}
                className={getNavLinkClass(isMenuListActive)}
              >
                {t.nav.menuList}
              </button>
            </li>

            {/* 3. Worldwide Exports */}
            <li className="shrink-0">
              <button
                type="button"
                onClick={e => handleNavClick('worldwide-export', e)}
                className={getNavLinkClass(isExportActive)}
              >
                {t.nav.worldwideExport}
              </button>
            </li>

            {/* 4. All Occasions */}
            <li className="shrink-0">
              <button
                type="button"
                onClick={e => handleNavClick('occasions', e)}
                className={getNavLinkClass(isOccasionsActive)}
              >
                {t.nav.allOccasions}
              </button>
            </li>

            {/* 5. FAQ */}
            <li className="shrink-0">
              <button
                type="button"
                onClick={e => handleNavClick('faq-section', e)}
                className={getNavLinkClass(isFaqActive)}
              >
                {t.nav.faq}
              </button>
            </li>

            {/* 6. More Dropdown (Testimonials & Founder Story) */}
            <li ref={moreDropdownRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMoreDropdownOpen(prev => !prev);
                  setLangDropdownOpen(false);
                }}
                aria-expanded={moreDropdownOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 ${getNavLinkClass(isMoreActive)}`}
              >
                <span>{t.nav.more}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreDropdownOpen ? 'rotate-180 text-[#F7DF94]' : ''
                  }`}
                />
              </button>

              {moreDropdownOpen && (
                <div
                  role="menu"
                  className="absolute right-0 xl:left-0 xl:right-auto top-full mt-2.5 w-52 rounded-xl bg-[#181613] border border-[#D4AF37]/40 shadow-[0_18px_40px_rgba(0,0,0,0.75)] py-1.5 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={e => handleNavClick('our-ethos', e)}
                    className={`font-nav w-full text-left px-4 py-2.5 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      isEthosActive
                        ? 'bg-[#241F17] text-[#F7DF94]'
                        : 'text-[#D4C8B6] hover:bg-[#221D15] hover:text-[#F7DF94]'
                    }`}
                  >
                    <span>{t.nav.ourEthos}</span>
                    {isEthosActive && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={e => handleNavClick('testimonials', e)}
                    className={`font-nav w-full text-left px-4 py-2.5 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      isTestimonialsActive
                        ? 'bg-[#241F17] text-[#F7DF94]'
                        : 'text-[#D4C8B6] hover:bg-[#221D15] hover:text-[#F7DF94]'
                    }`}
                  >
                    <span>{t.nav.testimonials}</span>
                    {isTestimonialsActive && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={e => handleNavClick('founder-story', e)}
                    className={`font-nav w-full text-left px-4 py-2.5 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      isFounderActive
                        ? 'bg-[#241F17] text-[#F7DF94]'
                        : 'text-[#D4C8B6] hover:bg-[#221D15] hover:text-[#F7DF94]'
                    }`}
                  >
                    <span>{t.nav.founderStory}</span>
                    {isFounderActive && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                  </button>
                </div>
              )}
            </li>
          </ul>

          {/* Language Dropdown */}
          <div ref={desktopLangRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setLangDropdownOpen(prev => !prev);
                setMoreDropdownOpen(false);
              }}
              aria-label="Select language"
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
              className="font-nav inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1C1915] hover:bg-[#241F17] border border-[#D4AF37]/35 hover:border-[#D4AF37]/70 text-xs text-[#F7F1E5] transition-colors cursor-pointer shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{currentLangOption.shortLabel}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#A89984] transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180 text-[#E5C158]' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-[#181613] border border-[#D4AF37]/40 shadow-[0_18px_40px_rgba(0,0,0,0.75)] py-1.5 z-50"
              >
                {LANGUAGE_OPTIONS.map(opt => {
                  const selected = currentLang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectLanguage(opt.code)}
                      className={`font-nav w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'bg-[#241F17] text-[#E5C158]'
                          : 'text-[#D4C8B6] hover:bg-[#221D15] hover:text-[#F7DF94]'
                      }`}
                    >
                      <span>{opt.fullLabel}</span>
                      {selected && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Official Instagram Social Button */}
          <a
            href={CONTACTS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-btn inline-flex items-center justify-center p-1.5 rounded-lg bg-[#1C1915] text-[#E5C158] border border-[#D4AF37]/35 hover:bg-[#2A1922] hover:text-[#F472B6] hover:border-[#E1306C]/65 transition-all shadow-xs shrink-0 cursor-pointer outline-none"
            title="Follow us on Instagram (@kanakadurgafoods)"
            aria-label="Follow Kanaka Durga Caterers on Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          {/* Official WhatsApp Button */}
          <a
            href={CONTACTS.whatsappPrimary()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-btn inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg text-xs bg-[#162C21] text-[#6EE7B7] border border-[#2E7D52]/60 hover:bg-[#1E5838] hover:text-white transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer outline-none"
            title="Chat with us on WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span className="hidden xl:inline">{t.nav.whatsApp}</span>
          </a>

          {/* Get Quote Button */}
          <button
            type="button"
            onClick={e => handleNavClick('quote-section', e)}
            className={`font-btn inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 rounded-lg text-[11.5px] xl:text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0 outline-none ${
              isQuoteActive
                ? 'bg-[#E5C158] text-[#141210] ring-2 ring-[#F7DF94] underline decoration-[#141210] underline-offset-4 shadow-md scale-[1.02]'
                : 'bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:underline hover:decoration-[#141210] hover:underline-offset-4 text-[#141210]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-[#141210]" />
            <span>{t.nav.getQuote}</span>
          </button>
        </nav>

        {/* Mobile Right Controls: Language Dropdown + Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <div ref={mobileLangRef} className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(prev => !prev)}
              aria-label="Select language"
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
              className="font-nav inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#1C1915] border border-[#D4AF37]/40 text-xs text-[#F7F1E5] hover:border-[#E5C158] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{currentLangOption.shortLabel}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#A89984] transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                aria-label="Language options"
                className="absolute right-0 top-full mt-2 w-44 rounded-xl bg-[#181613] border border-[#D4AF37]/40 shadow-[0_18px_40px_rgba(0,0,0,0.85)] py-1.5 z-50"
              >
                {LANGUAGE_OPTIONS.map(opt => {
                  const selected = currentLang === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectLanguage(opt.code)}
                      className={`font-nav w-full text-left px-3.5 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'bg-[#241F17] text-[#E5C158]'
                          : 'text-[#D4C8B6] hover:bg-[#221D15] hover:text-[#F7DF94]'
                      }`}
                    >
                      <span>{opt.fullLabel}</span>
                      {selected && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={e => {
              e.currentTarget.blur();
              setMobileMenuOpen(prev => !prev);
              setLangDropdownOpen(false);
            }}
            className="w-10 h-10 rounded-xl bg-[#1C1915] border border-[#D4AF37]/45 text-[#E5C158] hover:bg-[#24211D] hover:border-[#E5C158] flex items-center justify-center transition-colors cursor-pointer outline-none shadow-sm"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#F7F1E5]" />
            ) : (
              <Menu className="w-5 h-5 text-[#E5C158]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#181613] border-t border-[#332B1E] px-4 py-3 shadow-2xl">
          <ul className="list-none m-0 p-0 space-y-1">
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('hero')}
                className={getMobileNavLinkClass(isHomeActive)}
              >
                {t.nav.home}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('menu-list')}
                className={getMobileNavLinkClass(isMenuListActive)}
              >
                {t.nav.menuList}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('worldwide-export')}
                className={getMobileNavLinkClass(isExportActive)}
              >
                {t.nav.worldwideExport}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('occasions')}
                className={getMobileNavLinkClass(isOccasionsActive)}
              >
                {t.nav.allOccasions}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('faq-section')}
                className={getMobileNavLinkClass(isFaqActive)}
              >
                {t.nav.faq}
              </button>
            </li>
            {/* Collapsible More Group on Mobile */}
            <li>
              <button
                type="button"
                onClick={() => setMobileMoreOpen(prev => !prev)}
                aria-expanded={mobileMoreOpen}
                className={`flex items-center justify-between ${getMobileNavLinkClass(isMoreActive)}`}
              >
                <span>{t.nav.more}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform duration-200 ${
                    mobileMoreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileMoreOpen && (
                <ul className="list-none m-0 pl-4 py-1 space-y-1 bg-[#141210]/60 rounded-lg mt-1">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('our-ethos')}
                      className={`font-nav block w-full text-left py-2 text-xs transition-colors cursor-pointer ${
                        isEthosActive
                          ? 'text-[#F7DF94]'
                          : 'text-[#D4C8B6] hover:text-[#F7DF94]'
                      }`}
                    >
                      {t.nav.ourEthos}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('testimonials')}
                      className={`font-nav block w-full text-left py-2 text-xs transition-colors cursor-pointer ${
                        isTestimonialsActive
                          ? 'text-[#F7DF94]'
                          : 'text-[#D4C8B6] hover:text-[#F7DF94]'
                      }`}
                    >
                      {t.nav.testimonials}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleNavClick('founder-story')}
                      className={`font-nav block w-full text-left py-2 text-xs transition-colors cursor-pointer ${
                        isFounderActive
                          ? 'text-[#F7DF94]'
                          : 'text-[#D4C8B6] hover:text-[#F7DF94]'
                      }`}
                    >
                      {t.nav.founderStory}
                    </button>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        </div>
      )}

      {/* Live Scroll Progress Gold Hairline */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B2419]/60 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F7DF94] to-[#D4AF37] transition-transform duration-75 ease-out origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
};
