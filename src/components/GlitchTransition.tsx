import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Theme } from '../types';

export const GLITCH_MS = 1150;
/** When, inside the glitch, the page underneath swaps themes (the screen is fully covered by then). */
export const GLITCH_SWAP_MS = 520;

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.9'/></svg>\")";

const BAR_COLORS = ['#00fff0', '#ff00c8', '#ffffff', '#7c3aed', '#00fff0', '#111111'];

/** Full-screen glitch that hides the theme swap: tearing bars, falling streaks, static, a flash. */
export const GlitchTransition: React.FC<{ to: Theme }> = ({ to }) => {
  const toDark = to === 'dark';

  const bars = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        top: (i / 16) * 100 + Math.random() * 3,
        height: 2 + Math.random() * 9,
        dx: (Math.random() - 0.5) * 70,
        delay: Math.random() * 0.45,
        color: BAR_COLORS[i % BAR_COLORS.length],
      })),
    [],
  );

  const streaks = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i / 26) * 100 + Math.random() * 2,
        height: 12 + Math.random() * 28,
        delay: Math.random() * 0.35,
        color: i % 3 === 0 ? '#a855f7' : '#38bdf8',
      })),
    [],
  );

  const cover = toDark ? '0,0,0' : '255,255,255';

  return (
    <div className="pointer-events-auto fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Cover: ramps up, holds while the theme swaps, then drains away */}
      <motion.div
        className="absolute inset-0"
        initial={{ backgroundColor: `rgba(${cover},0)` }}
        animate={{ backgroundColor: [`rgba(${cover},0)`, `rgba(${cover},0.25)`, `rgba(${cover},1)`, `rgba(${cover},1)`, `rgba(${cover},0)`] }}
        transition={{ duration: GLITCH_MS / 1000, times: [0, 0.2, 0.42, 0.62, 1], ease: 'linear' }}
      />

      {/* Tearing colour bars that invert whatever is beneath them */}
      {bars.map((b, i) => (
        <motion.div
          key={i}
          className="absolute left-0 w-full mix-blend-difference"
          style={{ top: `${b.top}%`, height: `${b.height}%`, background: b.color }}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: [0, 1, 0, 1, 0], x: [0, b.dx, -b.dx, b.dx / 2, 0], scaleY: [1, 1.6, 0.6, 1.2, 1] }}
          transition={{ duration: 0.6, delay: b.delay, ease: 'linear' }}
        />
      ))}

      {/* Falling streaks: the drop into the cave (or the climb back out) */}
      {streaks.map((s, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] rounded-full"
          style={{ left: `${s.left}%`, height: `${s.height}vh`, background: `linear-gradient(to bottom, transparent, ${s.color})` }}
          initial={{ y: toDark ? '-40vh' : '110vh', opacity: 0 }}
          animate={{ y: toDark ? '120vh' : '-50vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.55, delay: s.delay, ease: 'easeIn' }}
        />
      ))}

      {/* Static */}
      <motion.div
        className="glitch-noise absolute inset-0 mix-blend-overlay"
        style={{ backgroundImage: NOISE }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0.35, 0.8, 0] }}
        transition={{ duration: GLITCH_MS / 1000, ease: 'linear' }}
      />

      {/* Scanline sweep */}
      <motion.div
        className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/40 to-transparent mix-blend-overlay"
        initial={{ y: '-30vh' }}
        animate={{ y: '130vh' }}
        transition={{ duration: 0.7, delay: 0.25, ease: 'linear' }}
      />

      {/* Caption */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.p
          className={`glitch-text font-mono text-xl font-black uppercase tracking-[0.4em] md:text-3xl ${toDark ? 'text-cyan-300' : 'text-fuchsia-600'}`}
          data-text={toDark ? 'FALLING…' : 'SURFACING…'}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1, 0] }}
          transition={{ duration: GLITCH_MS / 1000, times: [0, 0.25, 0.4, 0.7, 0.85] }}
        >
          {toDark ? 'FALLING…' : 'SURFACING…'}
        </motion.p>
      </div>
    </div>
  );
};
