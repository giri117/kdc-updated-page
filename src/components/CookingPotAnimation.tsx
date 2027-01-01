import React from 'react';

interface CookingPotAnimationProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  xs: { w: 42, h: 42 },
  sm: { w: 72, h: 72 },
  md: { w: 108, h: 108 },
  lg: { w: 186, h: 186 },
};

/**
 * Reusable slow-paced cooking animation:
 * Fresh vegetables arc down and drop into a steaming brass handi over a warm flame,
 * swirl with aromatic splashes and ladle stirring, and bloom into a hot prepared dish.
 */
export const CookingPotAnimation: React.FC<CookingPotAnimationProps> = ({
  size = 'md',
  className = '',
}) => {
  const { w, h } = SIZE_MAP[size];
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      className={`inline-flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={w}
        height={h}
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`brass-${uid}`} x1="42" y1="100" x2="138" y2="146" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F8E29D" />
            <stop offset="0.38" stopColor="#D4AF37" />
            <stop offset="0.78" stopColor="#9C711E" />
            <stop offset="1" stopColor="#6E4D12" />
          </linearGradient>
          <linearGradient id={`rim-${uid}`} x1="44" y1="98" x2="136" y2="98" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FCE9AE" />
            <stop offset="0.5" stopColor="#C9982E" />
            <stop offset="1" stopColor="#FCE9AE" />
          </linearGradient>
          <radialGradient id={`curry-${uid}`} cx="50%" cy="45%" r="55%">
            <stop stopColor="#FF9E3B" />
            <stop offset="0.55" stopColor="#D9531E" />
            <stop offset="1" stopColor="#7C2109" />
          </radialGradient>
          <radialGradient id={`dishGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#F7DF94" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#E5A93B" stopOpacity="0.18" />
            <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`hearthGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop stopColor="#FF8A2B" stopOpacity="0.5" />
            <stop offset="1" stopColor="#FF6B1A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle warm prepared-dish halo behind vessel (blooms as dish completes) */}
        <circle
          cx="90"
          cy="94"
          r="56"
          fill={`url(#dishGlow-${uid})`}
          className="kdc-cook-dish-glow"
        />

        {/* Soft hearth glow & flickering fire beneath the brass handi */}
        <ellipse cx="90" cy="154" rx="44" ry="12" fill={`url(#hearthGlow-${uid})`} />
        <g className="kdc-cook-flame" style={{ transformOrigin: '90px 154px' }}>
          <path
            d="M72 153 C68 144, 74 139, 77 146 C80 135, 89 133, 90 144 C93 133, 102 136, 103 146 C106 139, 112 144, 108 153 Z"
            fill="#FF7B1A"
          />
          <path
            d="M79 153 C77 146, 82 142, 85 147 C88 140, 93 140, 95 147 C98 142, 103 146, 101 153 Z"
            fill="#FFD452"
          />
        </g>

        {/* Ground shadow */}
        <ellipse cx="90" cy="157" rx="48" ry="6" fill="#090704" fillOpacity="0.6" />

        {/* === FALLING VEGETABLES (staggered gracefully into the vessel) === */}
        {/* 1. Red Tomato */}
        <g className="kdc-veg-drop-1">
          <circle cx="0" cy="0" r="9.5" fill="#E03B2A" stroke="#8C1D13" strokeWidth="1.2" />
          <ellipse cx="-2.8" cy="-3" rx="3" ry="1.8" fill="#FF8C7A" fillOpacity="0.7" />
          <path d="M-4 -8 Q0 -11 4 -8 M0 -8.5 L0 -12.5" stroke="#2D8A4E" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* 2. Orange Carrot Slice */}
        <g className="kdc-veg-drop-2">
          <circle cx="0" cy="0" r="8" fill="#F27D1A" stroke="#B54D0A" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="3.4" fill="#FFA94D" />
          <line x1="-2" y1="-2" x2="2" y2="2" stroke="#F7983E" strokeWidth="0.9" />
          <line x1="2" y1="-2" x2="-2" y2="2" stroke="#F7983E" strokeWidth="0.9" />
        </g>

        {/* 3. Purple Shallot / Onion Ring */}
        <g className="kdc-veg-drop-3">
          <circle cx="0" cy="0" r="8.5" fill="#B64E8A" stroke="#6F2250" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="5.6" fill="none" stroke="#F4CCE1" strokeWidth="1.3" />
          <circle cx="0" cy="0" r="2.8" fill="#E8A2C6" />
        </g>

        {/* 4. Green Guntur Chilli */}
        <g className="kdc-veg-drop-4">
          <path
            d="M-9 -2 C-5 -6, 3 -5, 10 3 C4 4, -5 4, -9 -2 Z"
            fill="#2EB85C"
            stroke="#166130"
            strokeWidth="1.2"
          />
          <path d="M-9 -2 Q-12 -5 -13 -7" stroke="#166130" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* 5. Golden Turmeric / Potato Cube */}
        <g className="kdc-veg-drop-5">
          <rect x="-7" y="-7" width="14" height="14" rx="3.5" fill="#EAB839" stroke="#9B6E14" strokeWidth="1.2" />
          <circle cx="-2.5" cy="-2" r="1.4" fill="#FCE59B" />
          <circle cx="3" cy="2.5" r="1.1" fill="#C98F1E" />
        </g>

        {/* 6. Fresh Coriander Leaf Sprig */}
        <g className="kdc-veg-drop-6">
          <path d="M0 7 L0 -4" stroke="#1E7B3B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="-4.5" cy="-2" rx="4.5" ry="3" transform="rotate(-25 -4.5 -2)" fill="#40C063" stroke="#1B6633" strokeWidth="0.9" />
          <ellipse cx="4.5" cy="-2" rx="4.5" ry="3" transform="rotate(25 4.5 -2)" fill="#34B356" stroke="#1B6633" strokeWidth="0.9" />
          <ellipse cx="0" cy="-6" rx="3.8" ry="3" fill="#4DD170" stroke="#1B6633" strokeWidth="0.9" />
        </g>

        {/* === Splash Droplets rising right after vegetables hit the simmering pot === */}
        <g className="kdc-cook-splash">
          <circle cx="72" cy="90" r="2.6" fill="#FF9E3B" />
          <circle cx="90" cy="84" r="3" fill="#F7DF94" />
          <circle cx="109" cy="89" r="2.4" fill="#FF7B1A" />
          <circle cx="81" cy="80" r="1.9" fill="#FFD452" />
          <circle cx="100" cy="79" r="2.1" fill="#FFA94D" />
        </g>

        {/* === Wooden Stirring Ladle (dips & stirs inside the pot) === */}
        <g className="kdc-cook-ladle" style={{ transformOrigin: '96px 102px' }}>
          <path d="M96 102 L124 62" stroke="#D9A760" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M96 102 L124 62" stroke="#F0C98D" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="125" cy="60.5" r="3.4" fill="#B57E3B" stroke="#7E5220" strokeWidth="1" />
        </g>

        {/* === Traditional Brass Cooking Vessel (Handi / Kadhai) === */}
        <g className="kdc-cook-pot-body" style={{ transformOrigin: '90px 124px' }}>
          {/* Left & Right decorative brass handles */}
          <path
            d="M46 109 C33 107, 33 121, 47 121"
            stroke="#E5C158"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M134 109 C147 107, 147 121, 133 121"
            stroke="#E5C158"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Main pot belly */}
          <path
            d="M48 103 C41 124, 53 145, 90 145 C127 145, 139 124, 132 103 Z"
            fill={`url(#brass-${uid})`}
            stroke="#FCE9AE"
            strokeWidth="1.4"
          />

          {/* Specular brass shine band */}
          <path
            d="M58 112 C56 122, 61 131, 72 136"
            stroke="#FFF4CC"
            strokeOpacity="0.48"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Decorative etched gold band */}
          <path
            d="M49 116 Q90 124 131 116"
            stroke="#FCE9AE"
            strokeOpacity="0.42"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Outer Brass Rim */}
          <ellipse
            cx="90"
            cy="101.5"
            rx="43.5"
            ry="10.5"
            fill={`url(#rim-${uid})`}
            stroke="#FCE9AE"
            strokeWidth="1.4"
          />

          {/* Rich Simmering Dish Surface inside vessel */}
          <ellipse cx="90" cy="101.5" rx="36" ry="7.4" fill={`url(#curry-${uid})`} />

          {/* Rising Simmer Bubbles on curry surface */}
          <circle cx="76" cy="101" r="2.6" fill="#FFD452" fillOpacity="0.85" className="kdc-cook-bubble-1" />
          <circle cx="94" cy="103" r="3.1" fill="#FFB347" fillOpacity="0.85" className="kdc-cook-bubble-2" />
          <circle cx="106" cy="100" r="2.2" fill="#FFF1BD" fillOpacity="0.82" className="kdc-cook-bubble-3" />

          {/* Floating garnish leaves that appear as the dish finishes */}
          <g className="kdc-cook-garnish">
            <ellipse cx="83" cy="99" rx="4.2" ry="2.2" transform="rotate(-18 83 99)" fill="#49C96B" />
            <ellipse cx="96" cy="98.5" rx="4" ry="2" transform="rotate(20 96 98.5)" fill="#36B357" />
            <circle cx="90" cy="101" r="2" fill="#FCE59B" />
          </g>
        </g>

        {/* === Fragrant Rising Steam Wisps === */}
        <path
          d="M72 88 C66 75, 79 65, 72 51"
          stroke="#FFF4D6"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity="0.82"
          className="kdc-cook-steam-1"
        />
        <path
          d="M90 85 C97 70, 83 59, 90 42"
          stroke="#F7DF94"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.86"
          className="kdc-cook-steam-2"
        />
        <path
          d="M108 88 C114 75, 102 65, 108 52"
          stroke="#FFF4D6"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeOpacity="0.78"
          className="kdc-cook-steam-3"
        />

        {/* === Prepared Dish Sparkle Stars (appear as the dish is ready) === */}
        <g className="kdc-cook-sparkle-1">
          <path d="M56 68 L58 62 L60 68 L66 70 L60 72 L58 78 L56 72 L50 70 Z" fill="#F7DF94" />
        </g>
        <g className="kdc-cook-sparkle-2">
          <path d="M126 60 L127.6 55.5 L129.2 60 L133.7 61.6 L129.2 63.2 L127.6 67.7 L126 63.2 L121.5 61.6 Z" fill="#FFF3C8" />
        </g>
      </svg>
    </div>
  );
};
