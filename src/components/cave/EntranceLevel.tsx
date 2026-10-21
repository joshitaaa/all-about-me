import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Gem, Lightbulb, Map } from 'lucide-react';
import { CaveGame } from './useCaveGame';
import { Stalactites } from './Scenery';

interface EntranceLevelProps {
  game: CaveGame;
  onBegin: () => void;
}

const HOW_TO = [
  { icon: Map, title: 'Five levels', body: 'Use the tabs along the bottom (or keys 1 to 5) to travel between them.' },
  { icon: Lightbulb, title: 'Objectives and hints', body: 'The bar at the top says what to do. Stuck? Press Hint.' },
  { icon: Gem, title: 'Collect relics', body: 'Finish a level to win its relic. Five relics open the vault with my resume.' },
];

export const EntranceLevel: React.FC<EntranceLevelProps> = ({ game, onBegin }) => (
  <div className="relative flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-8 text-center">
    <Stalactites />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="relative z-10 flex max-w-4xl flex-col items-center">
      <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.4em] text-purple-300">The other side of Joshita</p>
      <h1 className="mb-4 font-mono text-4xl font-black leading-tight text-amber-100 md:text-6xl">
        You fell into <span className="text-amber-400 [text-shadow:0_0_24px_rgba(245,158,11,.6)]">the cave.</span>
      </h1>
      <p className="mb-8 max-w-2xl text-base leading-relaxed text-stone-300 md:text-lg">
        My portfolio, rebuilt as a game. Dig through my projects, tools and past jobs, collect five relics, and unlock the vault.
      </p>

      <ul className="mb-8 grid w-full gap-3 md:grid-cols-3">
        {HOW_TO.map(({ icon: Icon, title, body }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.12 }}
            className="stone-panel rounded-xl p-4 text-left"
          >
            <h3 className="mb-1.5 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-widest text-amber-400">
              <Icon size={15} /> {title}
            </h3>
            <p className="text-sm leading-relaxed text-stone-400">{body}</p>
          </motion.li>
        ))}
      </ul>

      <motion.button
        type="button"
        onClick={onBegin}
        autoFocus
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        animate={{ boxShadow: ['0 0 0px rgba(245,158,11,0)', '0 0 32px rgba(245,158,11,.6)', '0 0 0px rgba(245,158,11,0)'] }}
        transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
        className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-10 py-4 font-mono text-base font-black uppercase tracking-widest text-stone-950"
      >
        {game.begun ? 'Descend again' : 'Begin descent'} <ArrowDown size={20} />
      </motion.button>
      {game.relicsDone > 0 && (
        <p className="mt-4 font-mono text-xs text-stone-500">Welcome back: {game.relicsDone} of {game.quests.length} relics already found.</p>
      )}
    </motion.div>
  </div>
);
