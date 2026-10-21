import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Check, GraduationCap, Pickaxe, Users } from 'lucide-react';
import { CERTIFICATIONS, CO_CURRICULAR, EDUCATION, EXPERIENCE } from '../../data';
import { CaveGame } from './useCaveGame';

export const ShaftLevel: React.FC<{ game: CaveGame }> = ({ game }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [surface, setSurface] = useState(false);
  const floor = EXPERIENCE.find((e) => e.id === selected);

  const ride = (id: string) => {
    setSurface(false);
    setSelected(id);
    game.markFloor(id);
  };

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-y-auto p-4 md:grid-cols-[250px_minmax(0,1fr)] lg:p-5">
      {/* The shaft: a rail of floors, with a lantern parked at the chosen one */}
      <div className="stone-panel flex flex-col rounded-2xl p-5">
        <h3 className="mb-4 flex items-center gap-2 border-b border-amber-500/20 pb-2 font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">
          <Pickaxe size={14} /> The Lift
        </h3>
        <ol className="relative flex flex-1 flex-col justify-between gap-3">
          <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-0.5 bg-gradient-to-b from-amber-500/70 via-amber-500/30 to-transparent" />
          {EXPERIENCE.map((e) => {
            const visited = game.floors.includes(e.id);
            const active = selected === e.id && !surface;
            return (
              <li key={e.id} className="relative">
                <button
                  type="button"
                  onClick={() => ride(e.id)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-3 rounded-lg border px-2 py-2 text-left transition ${
                    active ? 'border-amber-400/70 bg-amber-500/10' : 'border-transparent hover:border-stone-600 hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 font-mono text-[10px] font-black ${
                      active ? 'border-amber-300 bg-amber-400 text-stone-950 shadow-[0_0_14px_#f59e0b]' : visited ? 'border-emerald-500 bg-stone-950 text-emerald-400' : 'border-stone-600 bg-stone-950 text-stone-400'
                    }`}
                  >
                    {visited && !active ? <Check size={14} strokeWidth={3} /> : e.depth.replace(' m', '')}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-stone-100">{e.short}</span>
                    <span className="block font-mono text-[10px] text-stone-500">{e.depth} · {e.period}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => setSurface((s) => !s)}
          aria-pressed={surface}
          className={`mt-4 flex items-center justify-center gap-2 rounded-lg border px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
            surface ? 'border-purple-400 bg-purple-500/15 text-purple-200' : 'border-stone-600 text-stone-400 hover:border-purple-400 hover:text-purple-200'
          }`}
        >
          <GraduationCap size={14} /> Surface notes
        </button>
      </div>

      {/* Details */}
      <div className="stone-panel flex min-h-[260px] flex-col justify-center rounded-2xl p-6 md:p-8">
        <AnimatePresence mode="wait">
          {surface ? (
            <motion.div key="surface" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-6 lg:grid-cols-2">
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.25em] text-purple-300"><GraduationCap size={15} /> Education</h4>
                <ul className="space-y-3">
                  {EDUCATION.map((x) => (
                    <li key={x.title}>
                      <p className="text-sm font-semibold leading-snug text-stone-100">{x.title}</p>
                      <p className="mt-0.5 text-xs text-stone-500">{x.place} · {x.period}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5">
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.25em] text-purple-300"><Award size={15} /> Certifications</h4>
                  <ul className="space-y-1.5 text-sm text-stone-200">{CERTIFICATIONS.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.25em] text-purple-300"><Users size={15} /> Co-curricular</h4>
                  <ul className="space-y-1.5 text-sm text-stone-200">{CO_CURRICULAR.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
              </div>
            </motion.div>
          ) : floor ? (
            <motion.div key={floor.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="mb-2 font-mono text-sm font-bold text-amber-400">{floor.depth} · {floor.period}</p>
              <h4 className="mb-2 font-mono text-4xl font-black text-amber-100 lg:text-5xl">{floor.org}</h4>
              <p className="mb-7 text-lg font-semibold text-stone-300">{floor.role}</p>
              <ul className="list-disc space-y-3 pl-6 text-base leading-relaxed text-stone-300 marker:text-amber-500 lg:text-lg">
                {floor.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </motion.div>
          ) : (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 text-center">
              <Pickaxe className="h-12 w-12 text-amber-400/30" />
              <p className="font-mono text-base text-amber-200/80">The lift is waiting at the surface.</p>
              <p className="max-w-sm text-sm leading-relaxed text-stone-500">Choose a floor on the left to ride down. Deeper means older. The surface notes hold education and certifications.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
