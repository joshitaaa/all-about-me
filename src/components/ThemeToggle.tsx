import React from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { Theme } from '../types';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
  disabled?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle, disabled }) => {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Back to daylight' : 'Enter the cave (dark mode)'}
      className={`group relative flex h-10 w-[84px] items-center rounded-full border p-1 transition-colors duration-500 disabled:cursor-wait ${
        dark ? 'border-amber-500/40 bg-stone-950' : 'border-white/70 bg-sky-100/80 shadow-inner'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full transition-opacity duration-500 ${dark ? 'opacity-100' : 'opacity-0'}`}
        style={{ background: 'radial-gradient(circle at 80% 50%, rgba(245,158,11,.35), transparent 60%)' }}
      />
      <motion.span
        animate={{ x: dark ? 44 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full shadow-md ${
          dark ? 'bg-amber-400 text-stone-900 shadow-[0_0_14px_rgba(245,158,11,.9)]' : 'bg-white text-amber-500'
        }`}
      >
        {dark ? <Moon size={16} /> : <Sun size={16} />}
      </motion.span>
    </button>
  );
};
