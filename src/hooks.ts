import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** Returns the id of whichever of `ids` is currently crossing the middle of the viewport. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join('|')]);
  return active;
}

interface TypewriterOptions {
  /** ms per character */
  speed?: number;
  /** ms before the first character */
  startDelay?: number;
  /** ms pause between lines */
  linePause?: number;
}

/**
 * Types `lines` one after another. Returns the text typed so far for each line,
 * the index of the line currently being typed, and whether everything is done.
 */
export function useTypewriter(lines: string[], { speed = 90, startDelay = 400, linePause = 350 }: TypewriterOptions = {}) {
  const reduced = usePrefersReducedMotion();
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const done = reduced || lineIdx >= lines.length;

  useEffect(() => {
    if (done) return;
    const atStart = lineIdx === 0 && charIdx === 0;
    const line = lines[lineIdx];
    let delay = speed;
    if (atStart) delay = startDelay;
    else if (charIdx === 0) delay = linePause;

    const t = setTimeout(() => {
      if (charIdx < line.length) {
        setCharIdx(charIdx + 1);
      } else {
        setLineIdx(lineIdx + 1);
        setCharIdx(0);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [lineIdx, charIdx, done, lines, speed, startDelay, linePause]);

  const typed = lines.map((l, i) => {
    if (reduced || i < lineIdx) return l;
    if (i === lineIdx) return l.slice(0, charIdx);
    return '';
  });

  return { typed, activeLine: Math.min(lineIdx, lines.length - 1), done };
}
