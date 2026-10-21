import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import { LevelMeta } from './levels';
import { Quest } from './useCaveGame';

interface ObjectiveBarProps {
  quest: Quest | undefined;
  hintOpen: boolean;
  onToggleHint: () => void;
  next: LevelMeta | undefined;
  onNext: () => void;
}

/** Current objective for the level, a hint toggle, and a "next level" prompt once it is done. */
export const ObjectiveBar: React.FC<ObjectiveBarProps> = ({ quest, hintOpen, onToggleHint, next, onNext }) => {
  if (!quest) return null;
  return (
    <div className="relative z-20 flex-shrink-0 border-b border-amber-500/15 bg-black/45 backdrop-blur-sm">
      <div className="flex items-center gap-3 px-4 py-2 md:px-6">
        <span className="hidden font-mono text-[10px] font-black uppercase tracking-[0.25em] text-amber-400 sm:block">Objective</span>
        <p className="flex min-w-0 flex-1 items-center gap-2 text-sm text-stone-100">
          {quest.done && <Check size={16} className="flex-shrink-0 text-emerald-400" strokeWidth={3} />}
          <span className="truncate">{quest.done ? `${quest.relic} found! ${quest.text}` : quest.text}</span>
        </p>
        {quest.need > 1 && (
          <span className="font-mono text-xs font-bold text-amber-300" aria-label={`${quest.have} of ${quest.need}`}>
            {Math.min(quest.have, quest.need)}/{quest.need}
          </span>
        )}
        {quest.done && next && (
          <motion.button
            type="button"
            onClick={onNext}
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="flex items-center gap-1.5 rounded-md bg-amber-400 px-3 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-stone-950 hover:bg-amber-300"
          >
            {next.short} <ArrowRight size={13} />
          </motion.button>
        )}
        <button
          type="button"
          onClick={onToggleHint}
          aria-expanded={hintOpen}
          className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition ${
            hintOpen ? 'border-amber-300 bg-amber-400/15 text-amber-200' : 'border-stone-600 text-stone-400 hover:border-amber-400 hover:text-amber-300'
          }`}
        >
          <Lightbulb size={13} /> Hint
        </button>
      </div>
      <AnimatePresence>
        {hintOpen && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-4 pb-2 text-xs leading-relaxed text-amber-200/80 md:px-6"
          >
            {quest.hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
