import React from 'react';
import { motion } from 'motion/react';
import { PROJECT_FILTERS, ProjectFilter } from '../data';

interface ControlDeckProps {
  filter: ProjectFilter;
  onFilter: (f: ProjectFilter) => void;
  matching: number;
  total: number;
}

/** Hardware-style switches that filter the drive array by kind of project. */
export const ControlDeck: React.FC<ControlDeckProps> = ({ filter, onFilter, matching, total }) => (
  <div className="stone-panel flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl px-4 py-2.5">
    <h3 className="font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">Control Deck</h3>
    <div role="radiogroup" aria-label="Filter drives" className="flex flex-1 flex-wrap gap-x-4 gap-y-2">
      {PROJECT_FILTERS.map((f) => {
        const on = filter === f;
        return (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onFilter(f)}
            className="group flex items-center gap-1.5 focus:outline-none"
          >
            <span className="relative h-5 w-9 rounded-full border border-stone-600 bg-stone-950 shadow-[inset_0_2px_5px_rgba(0,0,0,.9)] group-focus-visible:ring-2 group-focus-visible:ring-amber-400">
              <motion.span
                animate={{ x: on ? 16 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                className={`absolute top-[2px] h-3.5 w-3.5 rounded-full border ${
                  on ? 'border-amber-300 bg-amber-400 shadow-[0_0_8px_#f59e0b]' : 'border-stone-500 bg-stone-600'
                }`}
              />
            </span>
            <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${on ? 'text-amber-300' : 'text-stone-500 group-hover:text-stone-300'}`}>{f}</span>
          </button>
        );
      })}
    </div>
    <span className="font-mono text-[10px] text-stone-400" aria-live="polite">
      <span className="text-amber-300">{matching}</span>/{total} drives shown
    </span>
  </div>
);
