import React from 'react';

/**
 * Red circular emblem showing a child figure with raised arms (Save the Children brand emblem).
 */
export function BrandLogoMark({
  size = 40,
  variant = 'glass',
}: {
  size?: number;
  variant?: 'glass' | 'bare';
}) {
  if (variant === 'bare') {
    return (
      <img
        src="/assets/aistudio/Logo_SavetheChildren__cropped__830bb88f.png"
        alt="Save the Children logo"
        width={size}
        height={size}
        className="shrink-0 object-contain select-none"
        style={{ width: size, height: size }}
      />
    );
  }

  const innerSize = Math.round(size * 0.72);

  return (
    <span
      className="relative inline-flex items-center justify-center rounded-full icon-glass-blush shrink-0"
      style={{ width: size, height: size }}
    >
      <img
        src="/assets/aistudio/Logo_SavetheChildren__cropped__830bb88f.png"
        alt="Save the Children logo"
        width={innerSize}
        height={innerSize}
        className="relative z-10 object-contain select-none drop-shadow-[0_1px_2px_rgba(228,0,43,0.18)]"
        style={{ width: innerSize, height: innerSize }}
      />
    </span>
  );
}

/**
 * Hand-drawn tilted outline heart SVG used in Hero (red) and CTA Banner (white).
 */
export function HandDrawnHeart({
  color = '#E4002B',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M40.5 67C39 66.2 12.5 47.8 9.2 28.4C7 15.8 16.6 6.8 27.8 8.7C34.2 9.8 38.4 14.8 40.3 19.4C42.9 13.8 48.2 8.2 55.6 8.2C66.6 8.2 74.1 17.6 70.9 29.8C67.4 43.2 50.6 58.9 40.5 67Z"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39.5 63.2C32 57.5 16.8 43.2 13.8 28.6C12 19.8 18.2 12.8 26.2 13.2"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

/**
 * Soft faded pink world-map silhouette illustration behind "Why It Matters".
 */
export function WorldMapBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <g fill="#E4002B" fillOpacity="0.22">
        {/* North America */}
        <path d="M90 78c18-12 52-18 82-12 24 5 46 20 56 38 10 18 4 40-10 50-16 12-30 8-42 18-10 8-14 26-28 32-12 5-28-6-36-18-8-14-14-28-26-38-18-14-22-30-16-48 4-10 10-16 20-22z" />
        {/* South America */}
        <path d="M204 220c18-4 42 8 52 26 8 16 12 38 4 56-10 22-26 48-42 64-8 8-20 4-24-8-6-20-6-42-12-62-8-24-12-46 0-64 6-8 14-10 22-12z" />
        {/* Europe */}
        <path d="M368 68c22-10 56-12 78-2 16 8 24 24 18 38-6 14-24 20-40 22-18 2-40 4-54-6-16-12-18-32-10-44 2-4 5-6 8-8z" />
        {/* Africa */}
        <path d="M380 144c26-6 62 0 84 18 18 14 26 38 20 60-6 22-20 44-30 66-8 18-20 42-38 46-18 4-32-18-36-36-6-22-18-42-26-64-10-24-14-56 4-76 6-8 14-12 22-14z" />
        {/* Asia */}
        <path d="M486 72c38-12 96-14 142 0 38 12 74 36 86 68 10 26-8 50-30 60-24 12-52 8-76 18-22 10-44 30-68 28-24-2-42-24-56-42-16-20-26-44-22-70 2-20 8-54 24-62z" />
        {/* Australia */}
        <path d="M626 266c22-8 50-2 68 12 16 12 22 34 10 50-10 14-34 22-54 16-22-6-40-26-40-48 0-14 6-26 16-30z" />
        {/* Subtle regional pins */}
        <circle cx="536" cy="184" r="6" fillOpacity="0.4" />
        <circle cx="424" cy="212" r="5" fillOpacity="0.35" />
        <circle cx="222" cy="264" r="5" fillOpacity="0.35" />
        <circle cx="578" cy="160" r="4" fillOpacity="0.35" />
      </g>
    </svg>
  );
}

/**
 * Atmospheric sunset silhouette illustration of joyful children with raised arms on a hill,
 * seamlessly blended with the red CTA banner gradient.
 */
export function SunsetChildrenSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="sunsetGlow" cx="62%" cy="58%" r="55%">
          <stop offset="0%" stopColor="#FFD27D" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#FF7A59" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#B30022" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hillShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A0018" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#4A000E" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Warm golden sun glow */}
      <rect width="600" height="320" fill="url(#sunsetGlow)" />
      <circle cx="372" cy="188" r="66" fill="#FFE0A3" fillOpacity="0.36" />

      {/* Distant soft cloud wisps */}
      <path d="M180 96c28-10 68-8 94 2" stroke="#FFD6A5" strokeWidth="8" strokeOpacity="0.16" strokeLinecap="round" />
      <path d="M405 124c34-8 84-6 116 4" stroke="#FFE2B8" strokeWidth="10" strokeOpacity="0.18" strokeLinecap="round" />

      {/* Rolling hill silhouette */}
      <path d="M60 320C160 250 280 218 415 218C495 218 552 232 600 248V320H60Z" fill="url(#hillShade)" />

      {/* Four joyful children silhouettes with raised arms */}
      <g fill="#580011">
        {/* Child 1 (left) */}
        <circle cx="294" cy="196" r="10" />
        <path d="M276 174c3 4 10 18 18 28 5-10 9-20 12-26 3-4 8-1 6 4-3 10-7 22-11 32l4 24h-22l3-24c-6-10-14-24-18-32-2-5 4-9 8-6z" />

        {/* Child 2 (center-left, jumping) */}
        <circle cx="352" cy="176" r="11" />
        <path d="M332 148c4 5 11 22 19 36 8-12 15-26 19-34 3-5 10-2 7 5-5 14-12 28-17 39l8 30h-26l4-28c-8-14-16-28-21-41-2-6 4-10 7-7z" />

        {/* Child 3 (center-right) */}
        <circle cx="412" cy="184" r="10.5" />
        <path d="M394 162c4 6 10 19 17 31 6-11 13-22 17-29 3-4 9-1 6 4-4 11-10 24-16 34l5 28h-24l3-27c-6-11-12-24-16-35-2-5 4-9 8-6z" />

        {/* Child 4 (right, smaller) */}
        <circle cx="468" cy="198" r="9.5" />
        <path d="M452 178c3 5 9 18 16 28 5-9 10-19 14-25 3-4 8-1 6 4-4 10-8 21-13 30l4 23h-22l3-23c-5-9-11-21-15-31-2-5 4-9 7-6z" />
      </g>
    </svg>
  );
}
