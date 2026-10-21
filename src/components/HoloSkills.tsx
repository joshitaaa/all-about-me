import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MotionValue, motion, useMotionValue, useScroll, useTransform } from 'motion/react';
import { SKILLS, SKILL_CATEGORIES } from '../data';
import { Logo } from './Logo';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks';

interface BubbleSpec {
  key: number;
  /** Position and size, as a share of the stage (left/top) and px (size). */
  left: number;
  top: number;
  size: number;
  /** Extra travel factor, so bubbles rise at different speeds. */
  extra: number;
  sway: number;
  dur: number;
  delay: number;
}

const COLS = 22;
const ROWS = 14;

/** A jittered grid of bubbles, so the whole screen is covered with no big gaps. */
const makeBubbles = (): BubbleSpec[] => {
  const out: BubbleSpec[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const big = Math.random() < 0.35;
      out.push({
        key: r * COLS + c,
        left: ((c + 0.2 + Math.random() * 0.6) / COLS) * 100,
        top: ((r + 0.2 + Math.random() * 0.6) / ROWS) * 100,
        size: big ? 120 + Math.random() * 90 : 80 + Math.random() * 60,
        extra: Math.random() * 0.5,
        sway: 8 + Math.random() * 18,
        dur: 3 + Math.random() * 3,
        delay: -Math.random() * 5,
      });
    }
  }
  return out;
};

interface BubbleProps {
  spec: BubbleSpec;
  progress: MotionValue<number>;
  height: MotionValue<number>;
}

/** One bubble of the curtain. It rises off the top of the screen as the section is scrolled. */
const Bubble: React.FC<BubbleProps> = ({ spec, progress, height }) => {
  const [popped, setPopped] = useState(false);
  const y = useTransform([progress, height], ([p, h]: number[]) => {
    const travel = ((spec.top / 100) * h + spec.size + 40) * (1 + spec.extra);
    return -Math.min(1, p / 0.92) * travel;
  });

  return (
    <motion.div style={{ left: `${spec.left}%`, top: `${spec.top}%`, y }} className="absolute">
      <div className="sea-sway" style={{ ['--sway' as string]: `${spec.sway}px`, ['--dur' as string]: `${spec.dur}s`, ['--delay' as string]: `${spec.delay}s` }}>
        <motion.div
          className="sea-bubble pointer-events-auto cursor-pointer"
          style={{ width: spec.size, height: spec.size }}
          animate={popped ? { scale: 1.5, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: popped ? 0.25 : 0.6 }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setPopped(true)}
          onClick={() => setPopped(true)}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
};

/**
 * Skills section, under-the-sea style: the skills sit still in their category grid, hidden behind a
 * screen full of bubbles. Scrolling lifts the bubbles away (hover or tap pops one early) and the
 * water clears to reveal the skills. Scrolling back up brings the bubbles down again.
 */
export const HoloSkills: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const desktop = useMediaQuery('(min-width: 768px)');

  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: desktop ? ['start start', 'end end'] : ['start 0.9', 'end 0.55'],
  });

  const bubbles = useMemo(makeBubbles, []);
  const height = useMotionValue(800);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => height.set(el.clientHeight));
    ro.observe(el);
    height.set(el.clientHeight);
    return () => ro.disconnect();
  }, [height]);

  // The skills stay put; they only come into view as the bubbles clear.
  const skillsOpacity = useTransform(scrollYProgress, [0.08, 0.6], [0, 1]);

  return (
    <section id="skills" ref={wrapRef} className="relative -mx-6 md:-mx-12 md:h-[230vh] lg:-mx-24">
      <div
        ref={stageRef}
        className="relative flex min-h-screen flex-col justify-center overflow-hidden py-24 md:sticky md:top-0 md:h-screen md:min-h-0 md:py-0 md:pt-20"
      >
        <div className="relative z-10 mx-auto mb-8 w-full max-w-7xl px-6 md:px-12 lg:px-24">
          <h2 className="mb-3 text-4xl font-serif text-slate-900 md:text-5xl">
            The <span className="italic text-vibrant-purple">Toolkit</span>
          </h2>
          <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink" />
        </div>

        {/* The skills never move */}
        <motion.div style={{ opacity: reduced ? 1 : skillsOpacity }} className="relative z-10 mx-auto grid w-full max-w-7xl gap-x-12 gap-y-6 px-6 md:grid-cols-2 md:px-12 lg:px-24">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat}>
              <h3 className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-vibrant-purple">
                {cat}
                <span className="mt-2 block h-px w-10 bg-vibrant-purple/40" />
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-3">
                {SKILLS.filter((s) => s.category === cat).map((s) => (
                  <div key={s.id} className="flex w-[76px] flex-col items-center gap-1.5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-white/80 shadow-[0_6px_18px_rgba(31,38,135,.12)]">
                      <Logo id={s.id} size={34} />
                    </div>
                    <span className="text-center text-[11px] font-semibold leading-tight text-slate-600">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* The sea: a screen full of bubbles, which rise away on scroll */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
            {bubbles.map((b) => (
              <Bubble key={b.key} spec={b} progress={scrollYProgress} height={height} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
