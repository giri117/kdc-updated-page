import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';

interface InstagramFollowBannerProps {
  currentLang: Language;
}

const copyByLang: Record<
  Language,
  { kicker: string; title: string; sub: string; cta: string; handlePrefix: string }
> = {
  en: {
    kicker: 'STAY CONNECTED',
    title: 'A Little More of What We Love – Follow Us on Instagram!',
    sub: 'Explore our latest food creations, festive menus, behind-the-scenes catering moments, special celebrations, and exclusive offers.',
    cta: 'Follow Us on Instagram',
    handlePrefix: 'Official Page:',
  },
  te: {
    kicker: 'కనెక్ట్ అయి ఉండండి',
    title: 'మాకు ఇష్టమైన రుచులలో మరికొంత – ఇన్‌స్టాగ్రామ్‌లో మమ్మల్ని ఫాలో అవ్వండి!',
    sub: 'మా తాజా వంటకాలు, పండుగ మెనూలు, తెరవెనుక క్యాటరింగ్ విశేషాలు, ప్రత్యేక వేడుకలు మరియు ప్రత్యేక ఆఫర్లను చూడండి.',
    cta: 'ఇన్‌స్టాగ్రామ్‌లో ఫాలో అవ్వండి',
    handlePrefix: 'అధికారిక పేజీ:',
  },
  hi: {
    kicker: 'जुड़े रहें',
    title: 'हमारे पसंदीदा स्वाद की एक झलक – इंस्टाग्राम पर हमें फ़ॉलो करें!',
    sub: 'हमारे ताज़ा व्यंजन, त्यौहारी मेनू, पर्दे के पीछे की कैटरिंग झलकियाँ, खास जश्न और विशेष ऑफ़र देखें।',
    cta: 'इंस्टाग्राम पर फ़ॉलो करें',
    handlePrefix: 'आधिकारिक पेज:',
  },
  ta: {
    kicker: 'தொடர்பில் இருங்கள்',
    title: 'எங்களுக்குப் பிடித்த சுவைகளில் இன்னும் கொஞ்சம் – இன்ஸ்டாகிராமில் பின்தொடரவும்!',
    sub: 'எங்கள் புதிய உணவுப் படைப்புகள், பண்டிகை மெனுக்கள், திரைக்குப் பின்னால் நடக்கும் கேட்டரிங் நிகழ்வுகள், சிறப்பு கொண்டாட்டங்கள் மற்றும் சலுகைகளைக் காணுங்கள்.',
    cta: 'இன்ஸ்டாகிராமில் பின்தொடரவும்',
    handlePrefix: 'அதிகாரப்பூர்வ பக்கம்:',
  },
  ml: {
    kicker: 'ബന്ധം നിലനിർത്തൂ',
    title: 'ഞങ്ങൾക്ക് പ്രിയപ്പെട്ട രുചികളിൽ അൽപ്പം കൂടി – ഇൻസ്റ്റാഗ്രാമിൽ ഫോളോ ചെയ്യൂ!',
    sub: 'ഞങ്ങളുടെ ഏറ്റവും പുതിയ വിഭവങ്ങൾ, ഉത്സവ മെനുകൾ, അണിയറ കാറ്ററിംഗ് കാഴ്ചകൾ, പ്രത്യേക ആഘോഷങ്ങൾ, എക്സ്ക്ലൂസീവ് ഓഫറുകൾ എന്നിവ കാണാം.',
    cta: 'ഇൻസ്റ്റാഗ്രാമിൽ ഫോളോ ചെയ്യൂ',
    handlePrefix: 'ഔദ്യോഗിക പേജ്:',
  },
  kn: {
    kicker: 'ಸಂಪರ್ಕದಲ್ಲಿರಿ',
    title: 'ನಮಗೆ ಇಷ್ಟವಾದ ರುಚಿಗಳಲ್ಲಿ ಇನ್ನಷ್ಟು – ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ನಮ್ಮನ್ನು ಫಾಲೋ ಮಾಡಿ!',
    sub: 'ನಮ್ಮ ಹೊಸ ಆಹಾರ ಸೃಷ್ಟಿಗಳು, ಹಬ್ಬದ ಮೆನುಗಳು, ತೆರೆಮರೆಯ ಕ್ಯಾಟರಿಂಗ್ ಕ್ಷಣಗಳು, ವಿಶೇಷ ಆಚರಣೆಗಳು ಮತ್ತು ಎಕ್ಸ್‌ಕ್ಲೂಸಿವ್ ಆಫರ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
    cta: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಫಾಲೋ ಮಾಡಿ',
    handlePrefix: 'ಅಧಿಕೃತ ಪೇಜ್:',
  },
};

export const InstagramFollowBanner: React.FC<InstagramFollowBannerProps> = ({ currentLang }) => {
  const copy = copyByLang[currentLang];

  return (
    <section
      aria-label="Follow Kanaka Durga Caterers on Instagram"
      className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#16130F] via-[#0F0E0C] to-[#1A150F] border border-[#D4AF37]/45 hover:border-[#E5C158]/80 transition-colors duration-300 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] px-5 py-7 sm:px-9 sm:py-9">
        {/* Subtle Gold Ambient Accents */}
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-60 h-60 rounded-full bg-[#D4AF37]/14 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -left-16 -bottom-16 w-52 h-52 rounded-full bg-[#E5C158]/10 blur-3xl pointer-events-none"
        />
        {/* Subtle Inner Top Gold Hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5C158]/60 to-transparent pointer-events-none"
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 text-center lg:text-left">
          {/* Left: Icon + Copy + Prominent Handle */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-5 min-w-0 max-w-3xl">
            <a
              href={CONTACTS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${CONTACTS.instagramHandle} on Instagram`}
              className="w-14 h-14 rounded-2xl bg-[#1C1813] border border-[#D4AF37]/55 hover:border-[#F7DF94] shadow-[0_0_24px_rgba(212,175,55,0.18)] flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              <InstagramIcon className="w-7 h-7 text-[#E5C158]" size={28} />
            </a>

            <div className="space-y-2 min-w-0">
              <span className="font-small-label inline-block text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] text-[#E5C158]">
                {copy.kicker}
              </span>

              <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#F7F1E5] leading-snug text-balance">
                {copy.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed">
                {copy.sub}
              </p>

              {/* Prominent Clickable Instagram Handle */}
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm">
                <span className="text-[#A89984]">{copy.handlePrefix}</span>
                <a
                  href={CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1C1813] border border-[#D4AF37]/50 hover:border-[#F7DF94] text-[#F7DF94] hover:text-white font-semibold tracking-wide transition-all duration-200 hover:shadow-[0_0_16px_rgba(229,193,88,0.28)] cursor-pointer break-all"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#E5C158] shrink-0" size={14} />
                  <span>{CONTACTS.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Gold CTA Button with Subtle Hover Animation */}
          <div className="w-full sm:w-auto shrink-0 flex flex-col items-center lg:items-end gap-2">
            <a
              href={CONTACTS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group font-btn btn-gold-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E5C158] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(229,193,88,0.55)] text-[#141210] text-xs sm:text-sm tracking-wide shadow-md transition-all duration-300 ease-out active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <InstagramIcon
                className="w-4 h-4 text-[#141210] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shrink-0"
                size={16}
              />
              <span>{copy.cta}</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#141210] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
