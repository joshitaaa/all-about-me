import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Project } from '../data';
import { LevelId, Theme } from '../types';
import { ArchiveLevel } from './cave/ArchiveLevel';
import { EntranceLevel } from './cave/EntranceLevel';
import { Hud } from './cave/Hud';
import { LEVELS, levelIndex } from './cave/levels';
import { LevelNav } from './cave/LevelNav';
import { ObjectiveBar } from './cave/ObjectiveBar';
import { LevelIntro, VaultOverlay } from './cave/Overlays';
import { Backdrop } from './cave/Scenery';
import { ShaftLevel } from './cave/ShaftLevel';
import { SignalLevel } from './cave/SignalLevel';
import { useCaveGame } from './cave/useCaveGame';
import { VeinLevel } from './cave/VeinLevel';

interface HackerModeProps {
  projects: Project[];
  theme: Theme;
  onToggleTheme: () => void;
  switching: boolean;
}

/**
 * The dark side as a one-screen game: no page scrolling, five levels on a tab bar, an objective
 * bar with hints, and five relics that unlock a vault holding the resume.
 */
export function HackerMode({ projects, theme, onToggleTheme, switching }: HackerModeProps) {
  const game = useCaveGame();
  const [level, setLevel] = useState<LevelId>(game.begun ? 'archive' : 'entrance');
  const [hintOpen, setHintOpen] = useState(false);
  const [showVault, setShowVault] = useState(false);
  const torchRef = useRef<HTMLDivElement>(null);

  const idx = levelIndex(level);
  const meta = LEVELS[idx];
  const quest = game.questFor(level);
  const next = LEVELS[idx + 1];
  const showIntro = level !== 'entrance' && !game.intros.includes(level);
  const allFound = game.relicsDone === game.quests.length;

  const go = useCallback((id: LevelId) => {
    setLevel(id);
    setHintOpen(false);
  }, []);

  // Keys 1-5 and the arrow keys travel between levels, unless a form field has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= LEVELS.length) go(LEVELS[n - 1].id);
      else if (e.key === 'ArrowRight' && !el.closest('[role=dialog]')) go(LEVELS[Math.min(LEVELS.length - 1, levelIndex(level) + 1)].id);
      else if (e.key === 'ArrowLeft' && !el.closest('[role=dialog]')) go(LEVELS[Math.max(0, levelIndex(level) - 1)].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, level]);

  // The fifth relic opens the vault, once.
  useEffect(() => {
    if (allFound && !game.celebrated) {
      setShowVault(true);
      game.celebrate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allFound, game.celebrated]);

  const onPointerMove = (e: React.PointerEvent) => {
    const el = torchRef.current;
    if (!el) return;
    el.style.setProperty('--mx', `${e.clientX}px`);
    el.style.setProperty('--my', `${e.clientY}px`);
  };

  const begin = () => {
    game.begin();
    go('archive');
  };

  return (
    <div onPointerMove={onPointerMove} className="cave-enter fixed inset-0 flex flex-col overflow-hidden font-sans text-stone-100 selection:bg-amber-500/30">
      <Backdrop torchRef={torchRef} />
      <Hud quests={game.quests} theme={theme} onToggleTheme={onToggleTheme} switching={switching} />
      <ObjectiveBar quest={quest} hintOpen={hintOpen} onToggleHint={() => setHintOpen((o) => !o)} next={next} onNext={() => next && go(next.id)} />

      <main className="relative z-10 min-h-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={level}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            {level === 'entrance' && <EntranceLevel game={game} onBegin={begin} />}
            {level === 'archive' && <ArchiveLevel game={game} projects={projects} />}
            {level === 'vein' && <VeinLevel game={game} />}
            {level === 'shaft' && <ShaftLevel game={game} />}
            {level === 'signal' && <SignalLevel game={game} />}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>{showIntro && <LevelIntro key={level} level={meta} index={idx} onClose={() => game.seeIntro(level)} />}</AnimatePresence>
        <AnimatePresence>
          {showVault && (
            <VaultOverlay
              onClose={() => setShowVault(false)}
              onOpenVault={() => {
                setShowVault(false);
                go('archive');
              }}
            />
          )}
        </AnimatePresence>
      </main>

      <LevelNav current={level} quests={game.quests} onGo={go} />
    </div>
  );
}
