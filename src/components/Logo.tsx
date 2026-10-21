import React from 'react';
import { SKILL_ICONS, logoColor } from '../skillIcons';

interface LogoProps {
  id: string;
  size?: number;
  onDark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ id, size = 32, onDark = false, className }) => {
  const icon = SKILL_ICONS[id];
  if (!icon) return null;
  const color = logoColor(icon.hex, onDark);

  if (icon.monogram) {
    return (
      <span
        className={`inline-flex items-center justify-center font-black lowercase tracking-tighter leading-none ${className ?? ''}`}
        style={{ width: size, height: size, color, fontSize: size * 0.5 }}
        aria-hidden="true"
      >
        {icon.monogram}
      </span>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} className={className} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
};
