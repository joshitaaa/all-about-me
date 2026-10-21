import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXPERIENCE, PROJECTS } from '../../data';
import { LevelId } from '../../types';

const KEY = 'joshita-cave-progress';
const PROJECT_COUNT = PROJECTS.filter((p) => !p.alwaysVisible).length;
const SCAN_GOAL = 5;
const FLOOR_GOAL = EXPERIENCE.length;

interface Progress {
  begun: boolean;
  mounted: string[];
  scanned: string[];
  floors: string[];
  signalled: boolean;
  /** "I'm in a hurry" opens the vault without finishing the quests. */
  skipped: boolean;
  celebrated: boolean;
  intros: LevelId[];
}

const EMPTY: Progress = { begun: false, mounted: [], scanned: [], floors: [], signalled: false, skipped: false, celebrated: false, intros: [] };

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

export interface Quest {
  id: string;
  level: LevelId;
  /** Name of the relic you win for finishing it. */
  relic: string;
  text: string;
  hint: string;
  have: number;
  need: number;
  done: boolean;
}

export function useCaveGame() {
  const [p, setP] = useState<Progress>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* progress just won't persist */
    }
  }, [p]);

  const quests: Quest[] = useMemo(() => {
    const mk = (q: Omit<Quest, 'done'>): Quest => ({ ...q, done: q.have >= q.need });
    return [
      mk({
        id: 'torch', level: 'entrance', relic: 'Torch',
        text: 'Read the briefing, then press Begin descent.',
        hint: 'Everything in the cave fits on one screen. The big amber button in the middle starts the game.',
        have: p.begun ? 1 : 0, need: 1,
      }),
      mk({
        id: 'archive', level: 'archive', relic: 'Archive Key',
        text: 'Mount all four project drives in the bay.',
        hint: 'Drag a drive onto the dashed bay, or press Mount. If a drive is missing, set the filter to ALL.',
        have: p.mounted.length, need: PROJECT_COUNT,
      }),
      mk({
        id: 'vein', level: 'vein', relic: 'Crystal Shard',
        text: 'Scan five crystals.',
        hint: 'Wait until the bubbles stop drifting, then click any crystal. The scanner on the right reports on it.',
        have: p.scanned.length, need: SCAN_GOAL,
      }),
      mk({
        id: 'shaft', level: 'shaft', relic: 'Deep Core',
        text: `Ride the lift to all ${FLOOR_GOAL} floors.`,
        hint: `Click each floor on the left rail: ${EXPERIENCE.map((e) => e.depth).join(', ')}.`,
        have: p.floors.filter((id) => EXPERIENCE.some((e) => e.id === id)).length, need: FLOOR_GOAL,
      }),
      mk({
        id: 'signal', level: 'signal', relic: 'Signal Flare',
        text: 'Send a signal: write to me or open one of my links.',
        hint: 'Any of the four link buttons counts, or fill in the form and fire the flare.',
        have: p.signalled ? 1 : 0, need: 1,
      }),
    ];
  }, [p]);

  const relicsDone = quests.filter((q) => q.done).length;
  const vaultOpen = relicsDone === quests.length || p.skipped;

  const addTo = useCallback(
    (key: 'mounted' | 'scanned' | 'floors') => (id: string) =>
      setP((prev) => (prev[key].includes(id) ? prev : { ...prev, [key]: [...prev[key], id] })),
    [],
  );

  return {
    ...p,
    quests,
    relicsDone,
    vaultOpen,
    questFor: (level: LevelId) => quests.find((q) => q.level === level),
    markMounted: addTo('mounted'),
    markScanned: addTo('scanned'),
    markFloor: addTo('floors'),
    begin: () => setP((prev) => ({ ...prev, begun: true })),
    signal: () => setP((prev) => (prev.signalled ? prev : { ...prev, signalled: true })),
    skip: () => setP((prev) => ({ ...prev, skipped: true })),
    celebrate: () => setP((prev) => ({ ...prev, celebrated: true })),
    seeIntro: (level: LevelId) => setP((prev) => (prev.intros.includes(level) ? prev : { ...prev, intros: [...prev.intros, level] })),
    reset: () => setP(EMPTY),
  };
}

export type CaveGame = ReturnType<typeof useCaveGame>;
