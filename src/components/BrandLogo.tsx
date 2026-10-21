import React, { useId } from 'react';

/** The "J" mark: a gradient tile, a hooked J, and a pair of bubbles nodding to the skills section. */
export const BrandMark: React.FC<{ size?: number; className?: string }> = ({ size = 36, className }) => {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.45" stopColor="#C026D3" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${id}-bg)`} />
      <path d="M38 13 V36 a11 11 0 0 1 -11 11 h-3" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="23" cy="16" r="5.5" fill="none" stroke="#fff" strokeWidth="2.6" opacity="0.95" />
      <circle cx="21.2" cy="14.2" r="1.3" fill="#fff" />
      <circle cx="48" cy="47" r="3.2" fill="none" stroke="#fff" strokeWidth="2" opacity="0.85" />
    </svg>
  );
};

/** The cursive word-art wordmark, for the nav bar and footer. */
export const BrandLogo: React.FC<{ size?: number; className?: string }> = ({ size = 36, className = '' }) => (
  <span className={`brand-wordart inline-block ${className}`} style={{ fontSize: size * 0.85 }}>
    Joshita
  </span>
);
