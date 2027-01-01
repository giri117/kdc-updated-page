import React from 'react';
import { Lock } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const f = translations[currentLang].footer;

  return (
    <footer id="site-footer" className="bg-[#0B0A09] text-[#D4C8B6] pt-7 pb-16 sm:pb-14 border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#A89984]">
          <p className="text-center sm:text-left break-words">{f.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5C158] cursor-pointer"
            >
              {f.bottomRating}
            </a>
            <span>•</span>
            <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
              {f.bottomHotline}
            </a>
            <span>•</span>
            <span className="flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7]">
                {f.bottomWhatsapp}
              </a>
            </span>
            <span>•</span>
            <a
              href={CONTACTS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E5C158] hover:text-[#F472B6] transition-colors cursor-pointer"
              aria-label="Follow Kanaka Durga Caterers on Instagram"
              title="Follow @kanakadurgafoods on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram: {CONTACTS.instagramHandle}</span>
            </a>
            <span>•</span>
            <a
              href="/?page=admin"
              className="inline-flex items-center gap-1 text-[#8C7F6B] hover:text-[#E5C158] transition-colors"
              aria-label="Owner Enquiries Portal"
              title="Owner Enquiries Portal"
            >
              <Lock className="w-3 h-3" />
              <span>Owner</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
