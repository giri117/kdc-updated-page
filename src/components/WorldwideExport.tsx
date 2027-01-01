import React from 'react';
import { Plane, Phone, CheckCircle2, Globe, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import { StaggerCard } from './ScrollReveal';
import exportCargoHeroImg from '../assets/images/export_worldwide_cargo_1797442708158.jpg';
import exportParcelBoxImg from '../assets/images/export_airtight_parcel_box_1797348265311.jpg';
import exportChilliImg from '../assets/images/export_guntur_chilli_powder_1797348264925.jpg';
import exportGheeImg from '../assets/images/export_organic_desi_ghee_1797348264862.jpg';

interface WorldwideExportProps {
  currentLang: Language;
}

const EXPORT_GALLERY_THUMBNAILS: {
  id: string;
  image: string;
  label: Record<Language, string>;
}[] = [
  {
    id: 'airtight',
    image: exportParcelBoxImg,
    label: {
      en: 'Air-Tight Customs Parcel',
      te: 'ఎయిర్-టైట్ ఎక్స్‌పోర్ట్ పార్సిల్',
      hi: 'एयर-टाइट एक्सपोर्ट पार्सल',
      ta: 'ஏர்-டைட் எக்ஸ்போர்ட் பார்சல்',
      ml: 'എയർ-ടൈറ്റ് എക്സ്പോർട്ട് പാഴ്സൽ',
      kn: 'ಏರ್-ಟೈಟ್ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಪಾರ್ಸೆಲ್',
    },
  },
  {
    id: 'chilli',
    image: exportChilliImg,
    label: {
      en: 'Guntur Chilli Powder',
      te: 'గుంటూరు మిర్చి పొడి',
      hi: 'गुंटूर मिर्च पाउडर',
      ta: 'குண்டூர் மிளகாய் தூள்',
      ml: 'ഗുണ്ടൂർ മുളകുപൊടി',
      kn: 'ಗುಂಟೂರು ಮೆಣಸಿನ ಪುಡಿ',
    },
  },
  {
    id: 'ghee',
    image: exportGheeImg,
    label: {
      en: 'Organic Desi Ghee',
      te: 'ఆర్గానిక్ దేశీ నెయ్యి',
      hi: 'ऑर्गेनिक देसी घी',
      ta: 'ஆர்கானிக் தேசி நெய்',
      ml: 'ഓർഗാനിക് ദേശി നെയ്യ്',
      kn: 'ಸಾವಯವ ದೇಸಿ ತುಪ್ಪ',
    },
  },
];

export const WorldwideExport: React.FC<WorldwideExportProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const exportItemsRow1 = t.export.items.slice(0, 3);
  const exportItemsRow2 = t.export.items.slice(3, 5);

  return (
    <section id="worldwide-export" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      <div className="relative overflow-hidden bg-[#181613] rounded-3xl border border-[#332B1E] p-6 sm:p-10 lg:p-12 shadow-lg">
        {/* Ambient Export Glow */}
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-[#6EE7B7]/6 rounded-full blur-3xl pointer-events-none animate-orb-drift" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative + Export Visual Showcase */}
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <span className="font-small-label inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#6EE7B7]">
              <Globe className="w-3.5 h-3.5 text-[#6EE7B7]" />
              {t.export.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#F7F1E5] leading-tight break-words">
              {t.export.title}
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed break-words">
              {t.export.desc
                .split(/\n\s*\n/)
                .map(p => p.trim())
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {/* Export Specialties List */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap gap-2.5">
                {exportItemsRow1.map((item, idx) => (
                  <StaggerCard key={idx} index={idx} className="max-w-full">
                    <span
                      title={item}
                      className="font-small-label inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#6EE7B7]/45 transition-colors text-xs text-[#F7F1E5] break-words max-w-full"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                      <span>{item}</span>
                    </span>
                  </StaggerCard>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {exportItemsRow2.map((item, idx) => (
                  <StaggerCard key={idx} index={idx + 3} className="max-w-full">
                    <span
                      title={item}
                      className="font-small-label inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#6EE7B7]/45 transition-colors text-xs text-[#F7F1E5] break-words max-w-full"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                      <span>{item}</span>
                    </span>
                  </StaggerCard>
                ))}
              </div>
            </div>

            {/* Three-Column Sealed Export Packaging Preview Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {EXPORT_GALLERY_THUMBNAILS.map(thumb => (
                <div
                  key={thumb.id}
                  className="bg-[#141210] rounded-xl border border-[#332B1E] overflow-hidden group hover:border-[#D4AF37]/50 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0E0D0B]">
                    <img
                      src={thumb.image}
                      alt={thumb.label[currentLang]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-2 py-2 text-center border-t border-[#2B2419]">
                    <span className="font-small-label block text-[10px] sm:text-[11px] text-[#E5C158] leading-tight truncate">
                      {thumb.label[currentLang]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Action Card with Prominent Export Cargo Showcase Image */}
          <div className="lg:col-span-5 min-w-0">
            <div className="bg-[#1C1915] rounded-2xl border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(212,175,55,0.22)]">
              {/* Export Parcel Dispatch Hero Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0D0B] border-b border-[#332B1E]">
                <img
                  src={exportCargoHeroImg}
                  alt={t.export.cardTitle}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1C1915] to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 sm:p-8 pt-5">
                <div className="flex items-center gap-2 mb-2">
                  <Plane className="w-5 h-5 text-[#D4AF37] animate-plane-glide shrink-0" />
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F7F1E5]">
                    {t.export.cardTitle}
                  </h3>
                </div>

                <p className="text-xs text-[#D4C8B6] leading-relaxed">
                  {t.export.cardSub}
                </p>

                {/* Action Buttons */}
                <div className="mt-6 space-y-3">
                  {/* Button 1: Open Worldwide Packaging Menu on a New Page */}
                  <a
                    href="/?page=worldwide-menu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-btn btn-gold-shimmer w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] text-xs sm:text-sm shadow-sm transition-all active:scale-[0.98]"
                  >
                    <span>{t.export.viewPackagingMenuBtn}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>

                  {/* Button 2: WhatsApp for Parcel Rates */}
                  <a
                    href={CONTACTS.whatsappDispatch()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-btn w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] hover:-translate-y-0.5 text-white text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>{t.export.whatsappBtn}</span>
                  </a>

                  {/* Button 3: Call Dispatch Desk */}
                  <a
                    href={CONTACTS.dispatchTelLink}
                    className="font-btn w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] text-xs border border-[#D4AF37]/35 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>{t.export.callBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
