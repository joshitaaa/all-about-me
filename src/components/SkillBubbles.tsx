import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data';
import { SKILL_ICONS, logoColor } from '../skillIcons';
import { Logo } from './Logo';
import { usePrefersReducedMotion } from '../hooks';

interface SkillBubblesProps {
  /** When set, settled logos become buttons and report clicks. */
  onSelect?: (skillId: string) => void;
  selectedId?: string | null;
}

type Phase = 'float' | 'settled';

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const FLOAT_MS = 3600;
const COL_GAP = 48;

/** Where every logo lands once the bubbles settle: skills grouped under their category label. */
function computeLayout(width: number, size: number) {
  const LABEL_H = 36;
  const cellW = size + 30;
  const cellH = size + 30;
  const cols = width >= 900 ? 2 : 1;
  const colW = (width - (cols - 1) * COL_GAP) / cols;
  const perRow = Math.max(1, Math.floor(colW / cellW));
  const colHeights = new Array(cols).fill(0);

  const targets: Record<string, { x: number; y: number }> = {};
  const labels: { name: string; x: number; y: number }[] = [];

  for (const cat of SKILL_CATEGORIES) {
    const members = SKILLS.filter((s) => s.category === cat);
    const col = colHeights.indexOf(Math.min(...colHeights));
    const colX = col * (colW + COL_GAP);
    const offsetX = colX + (colW - Math.min(perRow, members.length) * cellW) / 2;
    const y0 = colHeights[col];
    labels.push({ name: cat, x: offsetX, y: y0 });
    members.forEach((m, j) => {
      targets[m.id] = {
        x: offsetX + (j % perRow) * cellW + (cellW - size) / 2,
        y: y0 + LABEL_H + Math.floor(j / perRow) * cellH,
      };
    });
    colHeights[col] = y0 + LABEL_H + Math.ceil(members.length / perRow) * cellH + 10;
  }

  return { targets, labels, height: Math.max(...colHeights) };
}

/**
 * The cave's crystal wall: logos float as bubbles, then settle into labelled groups. Sized to fit a
 * fixed-height game screen. (The day side's version is HoloSkills.)
 */
export const SkillBubbles: React.FC<SkillBubblesProps> = ({ onSelect, selectedId }) => {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const bubbleRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const bodies = useRef<Record<string, Body>>({});
  const mouse = useRef<{ x: number; y: number } | null>(null);

  const [width, setWidth] = useState(0);
  const [phase, setPhase] = useState<Phase>(reduced ? 'settled' : 'float');
  const [inView, setInView] = useState(false);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const size = 66;
  const layout = useMemo(() => (width ? computeLayout(width, size) : null), [width, size]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const startFloat = useCallback(() => {
    clearTimeout(settleTimer.current);
    setPhase('float');
    settleTimer.current = setTimeout(() => setPhase('settled'), FLOAT_MS);
  }, []);

  // The float timer only starts once the section is actually on screen.
  useEffect(() => {
    if (inView && !reduced) startFloat();
    return () => clearTimeout(settleTimer.current);
  }, [inView, reduced, startFloat]);

  // Scatter the bubbles whenever a float phase begins (or the container resizes).
  useEffect(() => {
    if (!layout) return;
    const height = layout.height;
    SKILLS.forEach((s) => {
      const existing = bodies.current[s.id];
      const maxX = Math.max(0, width - size);
      const maxY = Math.max(0, height - size);
      if (!existing) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 0.9;
        bodies.current[s.id] = {
          x: Math.random() * maxX,
          y: Math.random() * maxY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        };
      } else {
        existing.x = Math.min(existing.x, maxX);
        existing.y = Math.min(existing.y, maxY);
      }
    });
  }, [layout, width, size]);

  // Float: a requestAnimationFrame loop that writes transforms straight to the DOM.
  useEffect(() => {
    if (phase !== 'float' || !layout) return;
    if (!inView) {
      // Not on screen yet: park the bubbles at their scattered positions.
      SKILLS.forEach((s) => {
        const el = bubbleRefs.current[s.id];
        const b = bodies.current[s.id];
        if (el && b) {
          el.style.transition = 'none';
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        }
      });
      return;
    }

    const maxX = Math.max(0, width - size);
    const maxY = Math.max(0, layout.height - size);
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      const list = SKILLS.map((s) => bodies.current[s.id]);

      list.forEach((b) => {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
        if (b.x > maxX) { b.x = maxX; b.vx = -Math.abs(b.vx); }
        if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
        if (b.y > maxY) { b.y = maxY; b.vy = -Math.abs(b.vy); }
      });

      // Soft collisions so the bubbles bump rather than overlap.
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const minD = size * 0.98;
          if (d < minD) {
            const nx = dx / d;
            const ny = dy / d;
            const push = (minD - d) / 2;
            a.x -= nx * push; a.y -= ny * push;
            b.x += nx * push; b.y += ny * push;
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rel < 0) {
              a.vx += rel * nx; a.vy += rel * ny;
              b.vx -= rel * nx; b.vy -= rel * ny;
            }
          }
        }
      }

      const m = mouse.current;
      list.forEach((b) => {
        if (m) {
          const dx = b.x + size / 2 - m.x;
          const dy = b.y + size / 2 - m.y;
          const d = Math.hypot(dx, dy) || 0.001;
          if (d < 130) {
            const f = ((130 - d) / 130) * 0.9;
            b.vx += (dx / d) * f;
            b.vy += (dy / d) * f;
          }
        }
        // Keep everything drifting: clamp speed into a gentle band.
        const sp = Math.hypot(b.vx, b.vy) || 0.001;
        const target = Math.min(2.4, Math.max(0.45, sp * 0.995));
        b.vx = (b.vx / sp) * target;
        b.vy = (b.vy / sp) * target;
      });

      SKILLS.forEach((s) => {
        const el = bubbleRefs.current[s.id];
        const b = bodies.current[s.id];
        if (el && b) {
          el.style.transition = 'none';
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        }
      });
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase, layout, width, size, inView]);

  // Settle: spring every logo into its slot in the grid.
  useEffect(() => {
    if (phase !== 'settled' || !layout) return;
    SKILLS.forEach((s, i) => {
      const el = bubbleRefs.current[s.id];
      const t = layout.targets[s.id];
      if (!el || !t) return;
      el.style.transition = reduced ? 'none' : `transform 950ms cubic-bezier(.2,1.25,.4,1) ${i * 22}ms`;
      el.style.transform = `translate3d(${t.x}px, ${t.y}px, 0)`;
      const b = bodies.current[s.id];
      if (b) { b.x = t.x; b.y = t.y; }
    });
  }, [phase, layout, reduced]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const settled = phase === 'settled';

  return (
    <div>
      <div
        ref={wrapRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => (mouse.current = null)}
        className="relative w-full"
        style={{ height: layout?.height ?? 480 }}
      >
        {layout?.labels.map((l) => (
          <div
            key={l.name}
            className="absolute text-[11px] font-black uppercase tracking-[0.25em] text-amber-400/90 transition-opacity duration-700"
            style={{ left: l.x + 6, top: l.y, opacity: settled ? 1 : 0, transitionDelay: settled ? '700ms' : '0ms' }}
          >
            {l.name}
            <span className="block mt-2 h-px w-10 bg-amber-400/40" />
          </div>
        ))}

        {SKILLS.map((s) => {
          const icon = SKILL_ICONS[s.id];
          const color = logoColor(icon.hex, true);
          return (
            <div
              key={s.id}
              ref={(el) => { bubbleRefs.current[s.id] = el; }}
              className="absolute left-0 top-0 will-change-transform"
              style={{ width: size, height: size }}
            >
              <div
                title={s.name}
                role={onSelect ? 'button' : undefined}
                tabIndex={onSelect && settled ? 0 : undefined}
                aria-label={onSelect ? `Scan ${s.name}` : undefined}
                aria-pressed={onSelect ? selectedId === s.id : undefined}
                onClick={onSelect && settled ? () => onSelect(s.id) : undefined}
                onKeyDown={onSelect && settled ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(s.id)) : undefined}
                className={`group relative flex h-full w-full items-center justify-center border transition-[border-radius,transform,box-shadow,background-color] duration-700 ${
                  settled ? 'hover:-translate-y-1.5 hover:scale-110' : ''
                } ${onSelect && settled ? 'cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-400' : ''} ${
                  selectedId === s.id ? 'ring-2 ring-amber-300' : ''
                } bg-stone-950/70 backdrop-blur-sm`}
                style={{
                  borderRadius: settled ? 14 : 9999,
                  borderColor: `${color}66`,
                  boxShadow: `0 0 ${settled ? 18 : 28}px ${color}44, inset 0 0 14px ${color}22`,
                }}
              >
                {/* Soap-bubble gloss, fades out as the bubble turns into a tile. */}
                <span
                  className="pointer-events-none absolute left-[18%] top-[12%] h-[14%] w-[30%] -rotate-[28deg] rounded-full bg-white/80 transition-opacity duration-700"
                  style={{ opacity: settled ? 0 : 0.25 }}
                />
                <Logo id={s.id} size={size * 0.5} onDark />
              </div>
              <span
                className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-stone-300 transition-opacity duration-700"
                style={{ opacity: settled ? 1 : 0, transitionDelay: settled ? '800ms' : '0ms' }}
              >
                {s.name}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={startFloat}
          disabled={reduced}
          className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 px-4 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 transition-colors hover:bg-amber-500/10 disabled:hidden"
        >
          <RotateCw size={14} /> Re-float
        </button>
      </div>
    </div>
  );
};
