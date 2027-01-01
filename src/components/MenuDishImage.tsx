import React, { useEffect, useRef, useState } from 'react';
import { CookingPotAnimation } from './CookingPotAnimation';

interface MenuDishImageProps {
  src?: string;
  alt: string;
  className?: string;
  loaderSize?: 'xs' | 'sm' | 'md' | 'lg';
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  draggable?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

/**
 * Renders a menu item image and seamlessly shows the vegetable-cooking-vessel
 * animation while the image loads or if it fails to load.
 */
export const MenuDishImage: React.FC<MenuDishImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loaderSize = 'sm',
  loading = 'eager',
  decoding = 'async',
  fetchPriority,
  draggable,
  referrerPolicy = 'no-referrer',
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    src ? 'loading' : 'error'
  );

  useEffect(() => {
    if (!src) {
      setStatus('error');
      return;
    }

    const img = imgRef.current;
    if (img && img.complete) {
      setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setStatus('loading');
    }
  }, [src]);

  const showLoader = !src || status !== 'loaded';

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#14110D]">
      {showLoader && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1A150E] via-[#13100C] to-[#0E0C09] transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <CookingPotAnimation size={loaderSize} />
        </div>
      )}

      {src && status !== 'error' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          referrerPolicy={referrerPolicy}
          draggable={draggable}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`${className} transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};
