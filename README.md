# Joshita Krishna: portfolio

Two sides, one engineer. A bright day side and a dark cave side, joined by a glitch transition (dark mode button, top right; the Konami code works too).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint    # tsc --noEmit
```

## The cave (dark mode)

A one-screen game, with no page scrolling. Five levels on a bottom tab bar (keys 1 to 5 also work): Entrance, Archive (projects), Crystal Vein (skills), Mine Shaft (experience) and Signal Room (contact). Each level has an objective, a hint, and a relic to win. Five relics unlock the vault drive, which holds the resume. Progress is saved in `localStorage` under `joshita-cave-progress`. Quests live in `src/components/cave/useCaveGame.ts`; level copy lives in `src/components/cave/levels.ts`.

## Where things live

- `src/data.ts`: profile, projects, skills, experience. Edit content here.
- `src/skillIcons.ts`: logo registry (simple-icons, plus hand-made Java, AWS and Tableau marks).
- `src/components/HumanMode.tsx`: day side (typewriter hero, walking avatar, projects, skill bubbles).
- `src/components/HackerMode.tsx` and `src/components/cave/`: the cave game shell and its levels.
- `src/components/Avatar.tsx`: plays `public/avatar/walk.mp4` (walk, turn, wave), keying out its white background on a canvas and looping only the wave itself: a forward-then-backward pass over frames 100 to 107, where the hand is momentarily still.
- `public/Joshita_Resume.pdf`: the resume served by every Resume button.

To show real screenshots on project cards, set `image` on a project in `data.ts`.
