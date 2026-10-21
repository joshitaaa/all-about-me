import React, { useMemo } from 'react';

/** Rock, a cursor-following torch, drifting embers and a vignette. Purely decorative. */
export const Backdrop: React.FC<{ torchRef: React.RefObject<HTMLDivElement | null> }> = ({ torchRef }) => {
  const motes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: (i * 47) % 100,
        size: 2 + (i % 3),
        duration: 14 + (i % 7) * 3,
        delay: -((i * 5) % 20),
        drift: ((i % 5) - 2) * 18,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="cave-rock absolute inset-0" />
      <div ref={torchRef} className="cave-torch absolute inset-0" />
      {motes.map((m, i) => (
        <span
          key={i}
          className="cave-mote"
          style={{ left: `${m.left}%`, width: m.size, height: m.size, animationDuration: `${m.duration}s`, animationDelay: `${m.delay}s`, ['--drift' as string]: `${m.drift}px` }}
        />
      ))}
      <div className="cave-vignette absolute inset-0" />
    </div>
  );
};

/** Ceiling spikes that hang from the top of whatever positioned parent it sits in. */
export const Stalactites: React.FC = () => {
  const d = useMemo(() => {
    const parts = ['M0 0'];
    for (let i = 0; i < 25; i++) {
      const x = i * 40;
      const h = 22 + Math.abs(Math.sin(i * 12.9898) * 78);
      parts.push(`L${x} 0 L${x + 20} ${h} L${x + 40} 0`);
    }
    parts.push('L1000 0 Z');
    return parts.join(' ');
  }, []);
  return (
    <svg viewBox="0 0 1000 110" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-16 w-full md:h-24" aria-hidden="true">
      <path d={d} fill="#080504" />
      <path d={d} fill="none" stroke="rgba(245,158,11,.12)" strokeWidth="1" />
    </svg>
  );
};
