import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-11 h-11',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }[size];

  if (imgError) {
    return (
      <div className={`logo-rays-wrap flex-shrink-0 ${className}`}>
        <span className="logo-rays-burst" aria-hidden="true" />
        <span className="logo-rays-ring" aria-hidden="true" />
        <div
          className={`relative z-10 ${sizeClasses} rounded-xl bg-[#181613] text-[#E5C158] border border-[#D4AF37]/50 flex items-center justify-center font-brand-name text-sm sm:text-base font-bold tracking-wider transition-transform duration-300`}
        >
          KDC
        </div>
      </div>
    );
  }

  return (
    <div className={`logo-rays-wrap flex-shrink-0 ${className}`}>
      <span className="logo-rays-burst" aria-hidden="true" />
      <span className="logo-rays-ring" aria-hidden="true" />
      <div
        className={`relative z-10 ${sizeClasses} rounded-xl overflow-hidden bg-[#161513] border border-[#D4AF37]/45 flex items-center justify-center transition-transform duration-300`}
      >
        <img
          src="/assets/aistudio/finalFrontSideLogo.webp"
          alt="Kanaka Durga Caterers Official Gold Emblem Logo"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover scale-105"
        />
      </div>
    </div>
  );
};
