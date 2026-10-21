import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HumanMode } from './components/HumanMode';
import { HackerMode } from './components/HackerMode';
import { GLITCH_MS, GLITCH_SWAP_MS, GlitchTransition } from './components/GlitchTransition';
import { PROJECTS } from './data';
import { Theme } from './types';

const STORAGE_KEY = 'joshita-theme';

// The classified drive is a cave-only toy; the day side lists real projects only.
const DAY_PROJECTS = PROJECTS.filter((p) => !p.alwaysVisible);

function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);
  const [glitchTo, setGlitchTo] = useState<Theme | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage can be blocked; the theme just won't persist */
    }
  }, [theme]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const toggleTheme = useCallback(() => {
    if (glitchTo) return;
    const next: Theme = theme === 'light' ? 'dark' : 'light';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }

    setGlitchTo(next);
    timers.current.push(
      setTimeout(() => {
        window.scrollTo(0, 0);
        setTheme(next);
      }, GLITCH_SWAP_MS),
      setTimeout(() => setGlitchTo(null), GLITCH_MS),
    );
  }, [theme, glitchTo]);

  // Easter egg: the Konami code drops you into the cave from anywhere.
  useEffect(() => {
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      i = e.key === code[i] ? i + 1 : e.key === code[0] ? 1 : 0;
      if (i === code.length) {
        i = 0;
        toggleTheme();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleTheme]);

  return (
    <>
      {theme === 'light' ? (
        <HumanMode projects={DAY_PROJECTS} theme={theme} onToggleTheme={toggleTheme} switching={!!glitchTo} />
      ) : (
        <HackerMode projects={PROJECTS} theme={theme} onToggleTheme={toggleTheme} switching={!!glitchTo} />
      )}
      {glitchTo && <GlitchTransition to={glitchTo} />}
    </>
  );
}
