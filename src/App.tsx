/**
 * Kanaka Durga Caterers - Official Single Page Web Application
 * Authentic Guntur Catering & Worldwide Export by Mr. Parvateesam Viswanadhuni
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OurEthos } from './components/OurEthos';
import { FounderStory } from './components/FounderStory';
import { FullMenuList } from './components/FullMenuList';
import { AllOccasions } from './components/AllOccasions';
import { WorldwideExport } from './components/WorldwideExport';
import { MenuAdvisory } from './components/MenuAdvisory';
import { Testimonials } from './components/Testimonials';
import { InstagramFollowBanner } from './components/InstagramFollowBanner';
import { QuoteForm, QuoteFormData } from './components/QuoteForm';
import { FAQSection } from './components/FAQSection';
import { ReserveDatesBanner } from './components/ReserveDatesBanner';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuoteSuccessModal } from './components/QuoteSuccessModal';
import { ScrollReveal } from './components/ScrollReveal';
import { CookingLoader } from './components/CookingLoader';
import { NewYearWishesModal } from './components/NewYearWishesModal';
import { WorldwideExportMenuPage } from './components/WorldwideExportMenuPage';
import { AdminDashboard } from './components/AdminDashboard';
import { Language } from './data/translations';

export default function App() {
  const [isWorldwideMenuPage] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return (
      params.get('page') === 'worldwide-menu' ||
      window.location.pathname === '/worldwide-menu'
    );
  });
  const [isAdminPage] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('page') === 'admin' || window.location.pathname === '/admin';
  });
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeMenuCategoryId, setActiveMenuCategoryId] = useState<string>('beverages');
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Marriages & Reception Banquets');

  // Quote modal state
  const [submittedQuote, setSubmittedQuote] = useState<{
    data: QuoteFormData;
    quoteId: string;
  } | null>(null);

  // New Year wishes modal shown for 10s right after loading finishes
  const [showNewYearWishes, setShowNewYearWishes] = useState<boolean>(false);

  const handleLoaderComplete = useCallback(() => {
    setShowNewYearWishes(true);
  }, []);

  const handleCloseNewYearWishes = useCallback(() => {
    setShowNewYearWishes(false);
  }, []);

  const manualScrollUntilRef = useRef<number>(0);

  // Scroll listener to update active tab dynamically in matching section order
  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < manualScrollUntilRef.current) {
        return;
      }

      // Always default to Home when at the top of the page
      if (window.scrollY < 40) {
        setActiveSection('hero');
        return;
      }

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 120;

      // Only trigger bottom-of-page fallback when user has scrolled down substantially
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom =
        docHeight > window.innerHeight + 200 &&
        window.scrollY > 200 &&
        window.innerHeight + window.scrollY >= docHeight - 24;

      if (nearBottom) {
        setActiveSection('founder-story');
        return;
      }

      const activationLine = headerHeight + 100;

      // Ordered from bottom to top of the page
      const sections = [
        { id: 'founder-story', navId: 'founder-story' },
        { id: 'faq-section', navId: 'faq-section' },
        { id: 'quote-section', navId: 'quote-section' },
        { id: 'menu-help', navId: 'quote-section' },
        { id: 'occasions', navId: 'occasions' },
        { id: 'testimonials', navId: 'testimonials' },
        { id: 'worldwide-export', navId: 'worldwide-export' },
        { id: 'our-ethos', navId: 'our-ethos' },
        { id: 'menu-list', navId: 'menu-list' },
        { id: 'hero', navId: 'hero' },
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const measureEl = el.closest('[data-reveal-root]') || el;
          const rect = measureEl.getBoundingClientRect();
          if (rect.top <= activationLine && rect.bottom > headerHeight + 20) {
            setActiveSection(sec.navId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run after layout settles on initial load
    const timer = window.setTimeout(handleScroll, 50);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    manualScrollUntilRef.current = Date.now() + 1400;
    setActiveSection(sectionId);

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      const measureEl = el.closest('[data-reveal-root]') || el;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 120;
      const targetTop =
        measureEl.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  };

  const handleToggleDish = (dishName: string) => {
    setSelectedDishes(prev =>
      prev.includes(dishName) ? prev.filter(d => d !== dishName) : [...prev, dishName]
    );
  };

  const handleSelectOccasion = (occasionTitle: string) => {
    setSelectedOccasion(occasionTitle);
    scrollToSection('quote-section');
  };

  const handleQuoteSubmitSuccess = (data: QuoteFormData, quoteId: string) => {
    setSubmittedQuote({ data, quoteId });
  };

  if (isAdminPage) {
    return <AdminDashboard />;
  }

  if (isWorldwideMenuPage) {
    return (
      <WorldwideExportMenuPage
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />
    );
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#11100E] text-[#F7F1E5] flex flex-col relative selection:bg-[#D4AF37]/30 selection:text-[#F7DF94]">
      {/* Initial frosted-veil cooking reveal loader */}
      <CookingLoader onComplete={handleLoaderComplete} />

      {/* Centered New Year 2027 wishes modal with firecrackers for 10 seconds after load */}
      <NewYearWishesModal
        isOpen={showNewYearWishes}
        onClose={handleCloseNewYearWishes}
        durationMs={10000}
      />

      {/* Navigation Header with active tab tracking and cursor pointer */}
      <Navbar
        currentLang={currentLang}
        activeSection={activeSection}
        onLanguageChange={setCurrentLang}
        onNavigate={scrollToSection}
      />

      {/* Main Single Page Sections in requested order with bi-directional ScrollReveal */}
      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {/* 1. Home / Hero Section */}
        <ScrollReveal immediate>
          <HeroSection
            currentLang={currentLang}
            onPlanBudgetClick={() => scrollToSection('quote-section')}
          />
        </ScrollReveal>

        {/* Full Catering Menu List */}
        <FullMenuList
          currentLang={currentLang}
          selectedDishes={selectedDishes}
          onToggleDish={handleToggleDish}
          activeCategoryId={activeMenuCategoryId}
          onSelectCategoryId={setActiveMenuCategoryId}
          onExitMenu={() => scrollToSection('worldwide-export')}
        />

        {/* Sacred Culinary Philosophy: Our Ethos */}
        <ScrollReveal>
          <OurEthos currentLang={currentLang} />
        </ScrollReveal>

        {/* 3. Worldwide Exports */}
        <ScrollReveal>
          <WorldwideExport currentLang={currentLang} />
        </ScrollReveal>

        {/* 4. Testimonials: Client Experiences & Honest Reviews */}
        <ScrollReveal>
          <Testimonials currentLang={currentLang} />
        </ScrollReveal>

        {/* Instagram Follow Strip for Daily Updates & Offers */}
        <ScrollReveal>
          <InstagramFollowBanner currentLang={currentLang} />
        </ScrollReveal>

        {/* 5. All Occasions */}
        <ScrollReveal>
          <AllOccasions
            currentLang={currentLang}
            onSelectOccasion={handleSelectOccasion}
          />
        </ScrollReveal>

        {/* Dedicated Menu Advisory leading into Get Quote */}
        <ScrollReveal>
          <MenuAdvisory currentLang={currentLang} />
        </ScrollReveal>

        {/* 6. Get Quote: Tailored Quote Form */}
        <ScrollReveal>
          <QuoteForm
            currentLang={currentLang}
            selectedDishes={selectedDishes}
            onRemoveDish={handleToggleDish}
            initialOccasion={selectedOccasion}
            onSubmitSuccess={handleQuoteSubmitSuccess}
          />
        </ScrollReveal>

        {/* 7. Frequently Asked Questions */}
        <ScrollReveal>
          <FAQSection
            currentLang={currentLang}
            onNavigateToQuote={() => scrollToSection('quote-section')}
          />
        </ScrollReveal>

        {/* 8. Founder Story (shifted after FAQ) */}
        <ScrollReveal>
          <FounderStory currentLang={currentLang} />
        </ScrollReveal>

        {/* Reserve Auspicious Dates Early Banner */}
        <ScrollReveal>
          <ReserveDatesBanner currentLang={currentLang} />
        </ScrollReveal>
      </main>

      {/* Compact Bottom Footer Bar */}
      <ScrollReveal>
        <Footer currentLang={currentLang} />
      </ScrollReveal>

      {/* Floating Action Buttons (Quote button always available everywhere) */}
      <FloatingActions currentLang={currentLang} onQuoteClick={() => scrollToSection('quote-section')} />

      {/* Success Confirmation Modal */}
      <QuoteSuccessModal
        currentLang={currentLang}
        isOpen={!!submittedQuote}
        onClose={() => setSubmittedQuote(null)}
        data={submittedQuote?.data || null}
        quoteId={submittedQuote?.quoteId || ''}
      />
    </div>
  );
}
