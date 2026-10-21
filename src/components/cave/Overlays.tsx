import React from 'react';
import { motion } from 'motion/react';
import { Gem, KeyRound } from 'lucide-react';
import { LevelMeta } from './levels';

const card = 'stone-panel w-full max-w-md rounded-2xl p-7 shadow-[0_20px_60px_rgba(0,0,0,.6)]';

/** "How to play" card shown the first time a level is entered. */
export const LevelIntro: React.FC<{ level: LevelMeta; index: number; onClose: () => void }> = ({ level, index, onClose }) => {
  const Icon = level.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }} role="dialog" aria-modal="true" aria-label={level.name} className={card}>
        <p className="mb-1 font-mono text-[10px] font-black uppercase tracking-[0.3em] text-purple-300">Level {index}</p>
        <h3 className="mb-5 flex items-center gap-3 font-mono text-2xl font-black text-amber-100">
          <Icon className="text-amber-400" /> {level.name}
        </h3>
        <ol className="mb-6 space-y-3">
          {level.intro.map((line, i) => (
            <li key={line} className="flex gap-3 text-sm leading-relaxed text-stone-300">
              <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-400/20 font-mono text-[11px] font-black text-amber-300">{i + 1}</span>
              {line}
            </li>
          ))}
        </ol>
        <button type="button" autoFocus onClick={onClose} className="w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-mono text-sm font-black uppercase tracking-widest text-stone-950 transition hover:brightness-110">
          Got it
        </button>
      </motion.div>
    </motion.div>
  );
};

/** Shown once, when the fifth relic is found. */
export const VaultOverlay: React.FC<{ onOpenVault: () => void; onClose: () => void }> = ({ onOpenVault, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
  >
    <motion.div initial={{ scale: 0.85, y: 24 }} animate={{ scale: 1, y: 0 }} role="dialog" aria-modal="true" aria-label="Vault unlocked" className={`${card} text-center`}>
      <motion.div animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] }} transition={{ duration: 1.4, repeat: Infinity }} className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 shadow-[0_0_40px_rgba(251,191,36,.5)]">
        <KeyRound size={32} />
      </motion.div>
      <p className="mb-1 font-mono text-[10px] font-black uppercase tracking-[0.3em] text-emerald-300">All five relics found</p>
      <h3 className="mb-3 font-mono text-2xl font-black text-amber-100">Vault unlocked</h3>
      <p className="mb-6 text-sm leading-relaxed text-stone-300">
        You have the Master Key. Go back to the Archive and mount the <b className="text-amber-200">Classified Data</b> drive to open my resume.
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 rounded-lg border border-stone-600 py-3 font-mono text-xs font-bold uppercase tracking-widest text-stone-300 hover:border-stone-400">
          Later
        </button>
        <button type="button" autoFocus onClick={onOpenVault} className="flex flex-[1.4] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-mono text-xs font-black uppercase tracking-widest text-stone-950 hover:brightness-110">
          <Gem size={14} /> Open the vault
        </button>
      </div>
    </motion.div>
  </motion.div>
);
