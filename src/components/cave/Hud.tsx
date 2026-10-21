import React from 'react';
import { Download, Gem, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../../data';
import { Theme } from '../../types';
import { ThemeToggle } from '../ThemeToggle';
import { Quest } from './useCaveGame';

interface HudProps {
  quests: Quest[];
  theme: Theme;
  onToggleTheme: () => void;
  switching: boolean;
}

/** Top bar: game title, relic tracker, an always-available resume link and the way back to daylight. */
export const Hud: React.FC<HudProps> = ({ quests, theme, onToggleTheme, switching }) => {
  const done = quests.filter((q) => q.done).length;
  return (
    <header className="relative z-30 flex h-14 flex-shrink-0 items-center justify-between gap-3 border-b border-amber-500/20 bg-stone-950/85 px-4 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-3">
        <TerminalIcon className="h-7 w-7 text-amber-400" />
        <div className="leading-tight">
          <h2 className="font-mono text-sm font-bold uppercase tracking-widest text-stone-100">Joshita&apos;s Cave</h2>
          <p className="hidden font-mono text-[10px] text-stone-500 sm:block">EXPLORER MODE</p>
        </div>
      </div>

      <div className="flex items-center gap-3" role="group" aria-label={`Relics collected: ${done} of ${quests.length}`}>
        <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-stone-500 sm:block">Relics</span>
        <div className="flex gap-1.5">
          {quests.map((q) => (
            <span
              key={q.id}
              title={`${q.relic}${q.done ? ' (found)' : ''}`}
              className={`flex h-7 w-7 items-center justify-center rounded-md border transition-all ${
                q.done ? 'border-amber-300 bg-amber-400/20 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,.55)]' : 'border-stone-700 bg-black/30 text-stone-700'
              }`}
            >
              <Gem size={14} />
            </span>
          ))}
        </div>
        <span className="font-mono text-xs font-bold text-amber-300">{done}/{quests.length}</span>
      </div>

      <div className="flex items-center gap-3">
        <a
          href={PROFILE.resume}
          download="Joshita_Krishna_Resume.pdf"
          title="Download my resume (always available)"
          className="hidden items-center gap-2 rounded-md border border-stone-600 bg-stone-900 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-stone-300 transition hover:border-purple-400 hover:text-purple-200 md:flex"
        >
          <Download size={13} /> Resume
        </a>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} disabled={switching} />
      </div>
    </header>
  );
};
