import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScanLine } from 'lucide-react';
import { PROJECTS, SKILLS } from '../../data';
import { Logo } from '../Logo';
import { SkillBubbles } from '../SkillBubbles';
import { CaveGame } from './useCaveGame';

export const VeinLevel: React.FC<{ game: CaveGame }> = ({ game }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const skill = SKILLS.find((s) => s.id === selected);
  const usedIn = selected ? PROJECTS.filter((p) => p.stack.includes(selected)) : [];

  const scan = (id: string) => {
    setSelected(id);
    game.markScanned(id);
  };

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-y-auto p-4 lg:grid-cols-[minmax(0,1fr)_290px] lg:p-5">
      <div className="stone-panel flex min-h-0 flex-col justify-center rounded-2xl p-4 lg:p-6">
        <SkillBubbles onSelect={scan} selectedId={selected} />
      </div>

      <aside className="stone-panel flex min-h-[260px] flex-col rounded-2xl p-5" aria-live="polite">
        <h3 className="mb-4 flex items-center gap-2 border-b border-amber-500/20 pb-2 font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">
          <ScanLine size={14} /> Crystal Scanner
          <span className="ml-auto font-mono text-stone-400">{game.scanned.length} scanned</span>
        </h3>
        <AnimatePresence mode="wait">
          {skill ? (
            <motion.div key={skill.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col">
              <div className="mb-4 flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-stone-950 shadow-[0_0_24px_rgba(245,158,11,.25)]">
                  <Logo id={skill.id} size={36} onDark />
                </span>
                <div>
                  <h4 className="font-mono text-xl font-black text-amber-100">{skill.name}</h4>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-purple-300">{skill.category}</p>
                </div>
              </div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-stone-500">Used in</p>
              {usedIn.length > 0 ? (
                <ul className="space-y-2">
                  {usedIn.map((p) => (
                    <li key={p.id} className="rounded-lg border border-stone-700 bg-black/30 px-3 py-2">
                      <p className="text-sm font-bold text-stone-100">{p.name}</p>
                      <p className="text-xs leading-snug text-stone-400">{p.impact}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-stone-400">Part of my toolkit, though not featured in one of the four projects here.</p>
              )}
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <ScanLine className="h-10 w-10 text-amber-400/30" />
              <p className="font-mono text-sm text-amber-200/80">Scanner idle.</p>
              <p className="max-w-[14rem] text-xs leading-relaxed text-stone-500">Wait for the crystals to settle, then click one to scan it.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </div>
  );
};
