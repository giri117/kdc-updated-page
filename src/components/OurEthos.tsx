import React from 'react';
import { Language, translations } from '../data/translations';

interface OurEthosProps {
  currentLang: Language;
}

export const OurEthos: React.FC<OurEthosProps> = ({ currentLang }) => {
  const ethos = translations[currentLang].ethos;
  const paragraphs = ethos.para2
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean);

  return (
    <section
      id="our-ethos"
      aria-labelledby="our-ethos-heading"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-36"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#17120C] via-[#120E09] to-[#17120C] border border-[#D4AF37]/35 px-6 py-12 sm:px-12 sm:py-16 shadow-2xl">
        {/* Subtle Warm Antique Gold Ambient Glow */}
        <div
          className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Section Title */}
          <div className="space-y-2">
            <h2
              id="our-ethos-heading"
              className="font-section-heading text-3xl sm:text-4xl lg:text-[42px] text-[#F7F1E5] leading-tight"
            >
              {ethos.title}
            </h2>
          </div>

          {/* Sacred Shloka Block — Shown ONLY in the currently selected language */}
          <div className="rounded-2xl bg-[#0D0A07]/90 border border-[#D4AF37]/30 px-5 py-8 sm:px-10 sm:py-10 space-y-2 shadow-inner">
            {currentLang === 'en' && (
              <p
                className="font-shloka-translit text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed"
                lang="en"
              >
                Brahmārpaṇaṃ brahma havir brahmāgnau brahmaṇā hutam |
                <br />
                Brahmaiva tena gantavyaṃ brahma-karma-samādhinā ||
              </p>
            )}

            {currentLang === 'hi' && (
              <p
                className="font-shloka-sanskrit text-xl sm:text-2xl lg:text-[28px] text-[#D4AF37] leading-relaxed tracking-wide"
                lang="sa"
              >
                ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् ।
                <br />
                ब्रह्मैव तेन गन्तव्यं ब्रह्मकर्मसमाधिना ॥
              </p>
            )}

            {currentLang === 'te' && (
              <p
                className="font-shloka-telugu text-lg sm:text-2xl lg:text-[26px] text-[#D4AF37] leading-relaxed tracking-wide"
                lang="te"
              >
                బ్రహ్మార్పణం బ్రహ్మ హవిర్బ్రహ్మాగ్నౌ బ్రహ్మణా హుతమ్ |
                <br />
                బ్రహ్మైవ తేన గంతవ్యం బ్రహ్మకర్మసమాధినా ||
              </p>
            )}

            {currentLang === 'ta' && (
              <p
                className="font-shloka-tamil text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed"
                lang="ta"
              >
                பிரஹ்மார்ப்பணம் பிரஹ்ம ஹவிர் பிரஹ்மாக்னௌ பிரஹ்மணா ஹுதம் |
                <br />
                பிரஹ்மைவ தேன கந்தவ்யம் பிரஹ்மகர்மசமாதினா ||
              </p>
            )}

            {currentLang === 'ml' && (
              <p
                className="font-shloka-malayalam text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed"
                lang="ml"
              >
                ബ്രഹ്മാർപ്പണം ബ്രഹ്മ ഹവിർ ബ്രഹ്മാഗ്നൗ ബ്രഹ്മണാ ഹുതം |
                <br />
                ബ്രഹ്മൈവ തേന ഗന്തവ്യം ബ്രഹ്മകർമസമാധിനാ ||
              </p>
            )}

            {currentLang === 'kn' && (
              <p
                className="font-shloka-kannada text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed"
                lang="kn"
              >
                ಬ್ರಹ್ಮಾರ್ಪಣಂ ಬ್ರಹ್ಮ ಹವಿರ್ಬ್ರಹ್ಮಾಗ್ನೌ ಬ್ರಹ್ಮಣಾ ಹುತಮ್ |
                <br />
                ಬ್ರಹ್ಮೈವ ತೇನ ಗಂತವ್ಯಂ ಬ್ರಹ್ಮಕರ್ಮಸಮಾಧಿನಾ ||
              </p>
            )}
          </div>

          {/* Hairline Antique Gold Separator */}
          <div className="flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="w-2 h-2 rotate-45 border border-[#D4AF37]" />
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>

          {/* Sacred Philosophy Prose */}
          <div className="space-y-4 text-sm sm:text-base text-[#E2D6C3] leading-relaxed sm:leading-loose max-w-3xl mx-auto text-center">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx} className="font-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
