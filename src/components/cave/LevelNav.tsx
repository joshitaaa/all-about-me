import React from 'react';
import { Check } from 'lucide-react';
import { LevelId } from '../../types';
import { LEVELS } from './levels';
import { Quest } from './useCaveGame';

interface LevelNavProps {
  current: LevelId;
  quests: Quest[];
  onGo: (id: LevelId) => void;
}

/** Bottom tab bar: one tab per level, with a tick when its relic is found. Keys 1-5 and arrows also work. */
export const LevelNav: React.FC<LevelNavProps> = ({ current, quests, onGo }) => (
  <nav aria-label="Levels" className="relative z-30 flex h-16 flex-shrink-0 items-stretch border-t border-amber-500/20 bg-stone-950/90 backdrop-blur-md">
    {LEVELS.map((l, i) => {
      const q = quests.find((x) => x.level === l.id);
      const done = !!q?.done;
      const active = l.id === current;
      const Icon = l.icon;
      return (
        <button
          key={l.id}
          type="button"
          onClick={() => onGo(l.id)}
          aria-current={active ? 'page' : undefined}
          className={`group relative flex flex-1 flex-col items-center justify-center gap-0.5 transition-colors ${
            active ? 'bg-amber-500/10 text-amber-300' : 'text-stone-500 hover:bg-white/5 hover:text-stone-200'
          }`}
        >
          {active && <span className="absolute inset-x-4 top-0 h-0.5 rounded-b bg-amber-400 shadow-[0_0_10px_#f59e0b]" />}
          <span className="relative">
            <Icon size={20} />
            {done && (
              <span className="absolute -right-2 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-stone-950">
                <Check size={9} strokeWidth={4} />
              </span>
            )}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
            <span className="text-stone-600">{i + 1}</span> <span className="hidden sm:inline">{l.short}</span>
          </span>
        </button>
      );
    })}
  </nav>
);
