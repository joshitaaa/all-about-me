import { Flame, Gem, HardDrive, Pickaxe, Radio, LucideIcon } from 'lucide-react';
import { LevelId } from '../../types';

export interface LevelMeta {
  id: LevelId;
  name: string;
  short: string;
  icon: LucideIcon;
  /** "How to play" lines shown the first time a level is entered. */
  intro: string[];
}

export const LEVELS: LevelMeta[] = [
  { id: 'entrance', name: 'The Entrance', short: 'Entrance', icon: Flame, intro: [] },
  {
    id: 'archive',
    name: 'The Archive',
    short: 'Archive',
    icon: HardDrive,
    intro: [
      'Each drive holds one of my projects.',
      'Drag a drive onto the Drive Bay, or press its Mount button.',
      'The screen draws how the project is built. Mount all four to win the relic.',
    ],
  },
  {
    id: 'vein',
    name: 'Crystal Vein',
    short: 'Crystals',
    icon: Gem,
    intro: [
      'Every crystal is a tool I use.',
      'Wait for them to settle, then click a crystal to scan it.',
      'The scanner shows where I have used it. Scan five to win the relic.',
    ],
  },
  {
    id: 'shaft',
    name: 'The Mine Shaft',
    short: 'Shaft',
    icon: Pickaxe,
    intro: [
      'Each floor of the shaft is a place I have worked.',
      'Click a floor to ride the lift down and read what happened there.',
      'Visit every floor to bring up the relic.',
    ],
  },
  {
    id: 'signal',
    name: 'Signal Room',
    short: 'Signal',
    icon: Radio,
    intro: [
      'Time to get in touch.',
      'Send a message, or open any of my links.',
      'That fires the last relic and opens the vault.',
    ],
  },
];

export const levelIndex = (id: LevelId) => LEVELS.findIndex((l) => l.id === id);
