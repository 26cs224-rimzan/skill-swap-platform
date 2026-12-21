import React from 'react';

interface SkillSwapLogoProps {
  className?: string;
  size?: number | string;
  showTagline?: boolean;
  animated?: boolean;
  glow?: boolean;
}

export const SkillSwapLogo: React.FC<SkillSwapLogoProps> = ({
  className = '',
  size = 64,
  showTagline = true,
  animated = false,
  glow = false,
}) => {
  const dimension = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      id="skill-swap-logo-container"
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: dimension, height: dimension }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full bg-blue-500/25 blur-xl animate-pulse pointer-events-none"
          aria-hidden="true"
        />
      )}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full transform transition-transform duration-500 ${
          animated ? 'hover:scale-105' : ''
        }`}
      >
        <defs>
          {/* Blue Gradient */}
          <linearGradient id="blueGrad" x1="120" y1="100" x2="380" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00A3FF" />
            <stop offset="100%" stopColor="#0055FF" />
          </linearGradient>

          {/* Navy Dark Gradient */}
          <linearGradient id="navyGrad" x1="380" y1="400" x2="120" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A1128" />
            <stop offset="100%" stopColor="#1C2541" />
          </linearGradient>

          {/* Border Ring Gradient */}
          <linearGradient id="ringGrad" x1="50" y1="50" x2="450" y2="450" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0B132B" />
          </linearGradient>

          {/* Text Path for "SHARE SKILLS , GROW TOGETHER" */}
          <path
            id="textArcPath"
            d="M 85,345 A 215,215 0 0,0 415,345"
            fill="none"
          />
        </defs>

        {/* Outer Circular Ring */}
        <circle
          cx="250"
          cy="250"
          r="230"
          stroke="url(#ringGrad)"
          strokeWidth="10"
          fill="transparent"
          className="transition-all duration-700"
        />

        {/* Side decorative indicator dots */}
        <circle cx="75" cy="190" r="6" fill="#0066FF" />
        <path d="M 75 208 L 75 295" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <circle cx="425" cy="190" r="6" fill="#0066FF" />
        <path d="M 425 208 L 425 295" stroke="#0066FF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* TOP BLUE COMPONENT: Student head + Curved Arrow + Hand */}
        {/* Top Student Head Circle */}
        <circle cx="190" cy="115" r="20" fill="#0080FF" />

        {/* Top Blue Curved Body with Arrow and Hand */}
        <g id="top-blue-arm">
          {/* Main Curved Body */}
          <path
            d="M 205 135 C 150 145 145 220 150 250 C 155 285 190 300 250 295 C 275 292 290 292 290 282 C 290 272 270 272 250 273 C 205 275 190 255 188 235 C 185 200 205 170 260 165 L 305 165 L 305 185 L 345 150 L 305 115 L 305 135 L 250 135 C 230 135 215 135 205 135 Z"
            fill="url(#blueGrad)"
          />

          {/* Blue Hand Fingers extending inward */}
          {/* Finger 1 */}
          <rect x="255" y="255" width="35" height="7" rx="3.5" fill="#0066FF" />
          {/* Finger 2 */}
          <rect x="250" y="266" width="40" height="7" rx="3.5" fill="#0066FF" />
          {/* Finger 3 */}
          <rect x="255" y="277" width="35" height="7" rx="3.5" fill="#0066FF" />
          {/* Thumb */}
          <rect x="265" y="288" width="22" height="6.5" rx="3" fill="#0066FF" />
        </g>

        {/* BOTTOM NAVY COMPONENT: Student head + Curved Arrow + Clasping Hand */}
        {/* Bottom Student Head Circle */}
        <circle cx="318" cy="365" r="20" fill="#0F172A" />

        {/* Bottom Navy Curved Body with Arrow and Hand */}
        <g id="bottom-navy-arm">
          {/* Main Curved Navy Body */}
          <path
            d="M 295 365 C 350 355 355 280 350 250 C 345 215 310 200 250 205 C 225 208 210 208 210 218 C 210 228 230 228 250 227 C 295 225 310 245 312 265 C 315 300 295 330 240 335 L 195 335 L 195 315 L 155 350 L 195 385 L 195 365 L 250 365 C 270 365 285 365 295 365 Z"
            fill="url(#navyGrad)"
          />

          {/* Navy Hand Fingers extending upward/inward */}
          {/* Finger 1 */}
          <rect x="220" y="185" width="42" height="7" rx="3.5" fill="#0F172A" />
          {/* Finger 2 */}
          <rect x="215" y="196" width="47" height="7" rx="3.5" fill="#0F172A" />
          {/* Finger 3 */}
          <rect x="220" y="207" width="42" height="7" rx="3.5" fill="#0F172A" />
          {/* Thumb */}
          <rect x="240" y="228" width="22" height="6.5" rx="3" transform="rotate(25 240 228)" fill="#0F172A" />
        </g>

        {/* Lower Arc Text: "SHARE SKILLS , GROW TOGETHER" */}
        {showTagline && (
          <text
            className="font-bold tracking-[0.22em] text-[18px] uppercase select-none fill-slate-900 dark:fill-white transition-colors duration-300"
            style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
          >
            <textPath href="#textArcPath" startOffset="50%" textAnchor="middle">
              SHARE SKILLS , GROW TOGETHER
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};
