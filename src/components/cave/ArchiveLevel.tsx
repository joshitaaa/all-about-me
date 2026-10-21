import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronRight, HardDrive, Lock, Terminal as TerminalIcon, X } from 'lucide-react';
import { PROFILE, Project, ProjectFilter, SKILLS, SKILL_CATEGORIES } from '../../data';
import { TerminalLine } from '../../types';
import { ControlDeck } from '../ControlDeck';
import { Logo } from '../Logo';
import { ProjectArt } from '../ProjectArt';
import { CaveGame } from './useCaveGame';

// Mermaid is heavy; only fetch it once someone mounts a drive.
const MermaidDiagram = lazy(() => import('../MermaidDiagram').then((m) => ({ default: m.MermaidDiagram })));

interface ArchiveLevelProps {
  game: CaveGame;
  projects: Project[];
}

const STATUS: Record<string, { label: string; color: string }> = {
  ONLINE: { label: 'READY', color: '#34d399' },
  STANDBY: { label: 'STANDBY', color: '#f59e0b' },
  ENCRYPTED: { label: 'LOCKED', color: '#f43f5e' },
};

const COMMANDS = ['help', 'about', 'projects', 'skills', 'resume', 'contact', 'clear'];

/** Fine pointers (mouse) can drag drives; touch users get the Mount button instead. */
const useFinePointer = () => {
  const [fine, setFine] = useState(() => window.matchMedia('(pointer: fine)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const on = () => setFine(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return fine;
};

interface DriveCardProps {
  project: Project;
  mounted: boolean;
  collected: boolean;
  locked: boolean;
  lockedNote: string;
  canDrag: boolean;
  onMount: () => void;
  onHover: (p: Project | null) => void;
  onDragStart: () => void;
  onDrag: (point: { x: number; y: number }) => void;
  onDragEnd: (point: { x: number; y: number }) => void;
}

const DriveCard: React.FC<DriveCardProps> = ({ project, mounted, collected, locked, lockedNote, canDrag, onMount, onHover, onDragStart, onDrag, onDragEnd }) => {
  const status = locked ? STATUS.ENCRYPTED : STATUS[project.status] ?? STATUS.ONLINE;
  return (
    <motion.div
      drag={canDrag && !mounted && !locked}
      dragSnapToOrigin
      dragElastic={0.12}
      onDragStart={onDragStart}
      onDrag={(_, info) => onDrag(info.point)}
      onDragEnd={(_, info) => onDragEnd(info.point)}
      whileDrag={{ scale: 1.04, zIndex: 60, boxShadow: '0 24px 40px rgba(0,0,0,.65)', cursor: 'grabbing' }}
      onHoverStart={() => onHover(project)}
      onHoverEnd={() => onHover(null)}
      className={`relative flex h-[54px] flex-shrink-0 items-stretch rounded-md border border-stone-600 bg-gradient-to-b from-stone-700 to-stone-800 shadow-[5px_5px_0_rgba(0,0,0,.75)] transition-opacity ${
        mounted ? 'pointer-events-none opacity-30 grayscale' : locked ? 'opacity-80' : canDrag ? 'cursor-grab' : ''
      }`}
    >
      <div className="flex w-5 flex-shrink-0 flex-col items-center justify-center gap-1 rounded-l-md border-r border-stone-900 bg-stone-600" aria-hidden="true">
        <span className="h-0.5 w-2.5 rounded bg-stone-800" />
        <span className="h-0.5 w-2.5 rounded bg-stone-800" />
        <span className="h-0.5 w-2.5 rounded bg-stone-800" />
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3">
        <div className="min-w-0">
          <h4 className="flex items-center gap-1.5 truncate text-[13px] font-bold text-white">
            {project.name}
            {collected && <Check size={12} className="flex-shrink-0 text-emerald-400" strokeWidth={3} />}
          </h4>
          <p className="truncate font-mono text-[9px] text-stone-400">{locked ? lockedNote : project.tag}</p>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2.5">
          <span className="flex items-center gap-1.5 font-mono text-[9px] font-bold tracking-widest" style={{ color: status.color }}>
            <span className="h-2 w-2 rounded-full" style={{ background: status.color, boxShadow: `0 0 8px ${status.color}` }} />
            <span className="hidden 2xl:inline">{mounted ? 'IN BAY' : status.label}</span>
          </span>
          <button
            type="button"
            onClick={onMount}
            onPointerDownCapture={(e) => e.stopPropagation()}
            disabled={mounted}
            aria-label={`Mount ${project.name}`}
            className="rounded border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-amber-300 transition hover:bg-amber-500/25 focus-visible:ring-2 focus-visible:ring-amber-400 disabled:opacity-40"
          >
            {locked ? <Lock size={11} /> : 'Mount'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const ArchiveLevel: React.FC<ArchiveLevelProps> = ({ game, projects }) => {
  const lineSeq = useRef(0);
  const mkLines = (ls: Omit<TerminalLine, 'id'>[]): TerminalLine[] => ls.map((l) => ({ ...l, id: `l-${lineSeq.current++}` }));

  const [lines, setLines] = useState<TerminalLine[]>(() =>
    mkLines([
      { text: 'Archive online... [OK]', type: 'system' },
      { text: `${projects.length} drives detected. [OK]`, type: 'system', delay: 0.3 },
      { text: 'Pick a drive to begin, or type "help".', type: 'output', delay: 0.6 },
    ]),
  );
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [activeDiagram, setActiveDiagram] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [overBay, setOverBay] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [command, setCommand] = useState('');

  const bayRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const diagramTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const canDrag = useFinePointer();

  const addLines = (ls: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [...prev, ...mkLines(ls)]);
    if (!termOpen) setUnread((n) => n + 1);
  };

  const real = projects.filter((p) => !p.alwaysVisible);
  const visible = projects.filter((p) => p.alwaysVisible || filter === 'All' || p.categories.includes(filter));
  const matching = visible.filter((p) => !p.alwaysVisible).length;
  const mountedProject = projects.find((p) => p.id === activeProject) ?? null;

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, termOpen]);

  useEffect(() => () => clearTimeout(diagramTimer.current), []);

  const mountDrive = (id: string) => {
    if (id === activeProject) return;
    const proj = projects.find((p) => p.id === id);
    if (!proj) return;

    if (proj.alwaysVisible && !game.vaultOpen) {
      addLines([
        { text: `mount ${proj.tag}`, type: 'input' },
        { text: `Access denied. This drive needs the Master Key: find all five relics first (${game.relicsDone}/${game.quests.length}).`, type: 'error', delay: 0.3 },
      ]);
      return;
    }

    clearTimeout(diagramTimer.current);
    setActiveProject(id);
    setActiveDiagram(null);
    setHovered(null);

    if (proj.alwaysVisible) {
      setUnlocked(true);
      addLines([
        { text: `mount ${proj.tag}`, type: 'input' },
        { text: 'Master Key accepted. Decrypting... [OK]', type: 'system', delay: 0.4 },
        { text: 'Access granted. Resume and contact details are on the screen.', type: 'output', delay: 0.9 },
      ]);
      return;
    }

    setUnlocked(false);
    game.markMounted(id);
    addLines([
      { text: `mount ${proj.tag}`, type: 'input' },
      { text: 'Reading drive... [OK]', type: 'system', delay: 0.3 },
      { text: `Loaded: ${proj.name}. ${proj.humanDesc}`, type: 'output', delay: 0.8 },
      { text: `Impact: ${proj.impactValue}${proj.impactUnit} ${proj.impactLabel.toLowerCase()}.`, type: 'output', delay: 1.1 },
    ]);
    diagramTimer.current = setTimeout(() => setActiveDiagram(proj.diagram), 1200);
  };

  const eject = () => {
    clearTimeout(diagramTimer.current);
    setActiveProject(null);
    setActiveDiagram(null);
    setUnlocked(false);
    addLines([
      { text: 'eject', type: 'input' },
      { text: 'Drive ejected. The bay is empty.', type: 'system', delay: 0.2 },
    ]);
  };

  const changeFilter = (f: ProjectFilter) => {
    setFilter(f);
    const n = real.filter((p) => f === 'All' || p.categories.includes(f)).length;
    addLines([
      { text: `filter ${f.toLowerCase()}`, type: 'input' },
      { text: `Showing ${n} ${n === 1 ? 'drive' : 'drives'}${f === 'All' ? '' : ` tagged ${f}`}.`, type: 'output', delay: 0.2 },
    ]);
  };

  const hitsBay = (p: { x: number; y: number }) => {
    const r = bayRef.current?.getBoundingClientRect();
    if (!r) return false;
    return p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const echo: Omit<TerminalLine, 'id'> = { text: cmd, type: 'input' };

    switch (cmd) {
      case 'help':
        addLines([echo, { text: `Commands: ${COMMANDS.join(', ')}. You can also click the chips above.`, type: 'output', delay: 0.2 }]);
        break;
      case 'about':
        addLines([
          echo,
          { text: `${PROFILE.name}: software engineer and AI enthusiast.`, type: 'output', delay: 0.2 },
          { text: 'Dual-degree at SMU (BSc Computer Science in AI & Cyber Physical Systems, Master of IT in Business). Interned at PayPal and Accenture.', type: 'output', delay: 0.4 },
        ]);
        break;
      case 'projects':
        addLines([echo, ...real.map((p, i) => ({ text: `${p.name}: ${p.short}`, type: 'output' as const, delay: 0.2 + i * 0.15 }))]);
        break;
      case 'skills':
        addLines([
          echo,
          ...SKILL_CATEGORIES.map((c, i) => ({
            text: `${c}: ${SKILLS.filter((s) => s.category === c).map((s) => s.name).join(', ')}`,
            type: 'output' as const,
            delay: 0.2 + i * 0.15,
          })),
        ]);
        break;
      case 'resume':
        addLines([echo, { text: 'Downloading resume...', type: 'system', delay: 0.2 }]);
        window.open(PROFILE.resume, '_blank');
        break;
      case 'contact':
        addLines([
          echo,
          { text: `Email: ${PROFILE.email}`, type: 'output', delay: 0.2 },
          { text: `LinkedIn: ${PROFILE.linkedin}`, type: 'output', delay: 0.3 },
          { text: `GitHub: ${PROFILE.github}`, type: 'output', delay: 0.4 },
        ]);
        break;
      case 'clear':
        setLines([]);
        break;
      default:
        addLines([echo, { text: `Unknown command "${cmd}". Type "help" to see what works.`, type: 'error', delay: 0.2 }]);
    }
  };

  const onSubmitCommand = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(command);
    setCommand('');
  };

  const toggleTerminal = () => {
    setTermOpen((o) => !o);
    setUnread(0);
  };

  const statusChip = mountedProject
    ? { text: `RUNNING: ${mountedProject.name.toUpperCase()}`, cls: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' }
    : { text: 'WAITING FOR A DRIVE', cls: 'border-amber-400/40 bg-amber-400/10 text-amber-300' };

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-y-auto p-4 lg:grid-cols-[330px_minmax(0,1fr)] lg:overflow-y-auto lg:p-5">
      {/* Left: filter, bay, drives. Nothing here clips, so a dragged drive is never cut off. */}
      <div className="flex min-h-0 flex-col gap-3">
        <div className="stone-panel rounded-xl px-4 py-3">
          <h3 className="mb-2 flex items-center justify-between font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">
            <span>Drive Bay</span>
            <span className="flex items-center gap-2">
              {mountedProject && (
                <button type="button" onClick={eject} className="rounded border border-rose-500/50 px-2 py-0.5 text-[10px] text-rose-300 transition hover:bg-rose-500/15">
                  Eject
                </button>
              )}
              <span className={`h-2 w-2 rounded-full ${mountedProject ? 'animate-pulse bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-500 shadow-[0_0_8px_#f59e0b]'}`} />
            </span>
          </h3>
          <div
            ref={bayRef}
            className={`relative h-[88px] w-full overflow-hidden rounded-sm border-x-8 border-y-4 bg-black/60 shadow-[inset_0_10px_20px_rgba(0,0,0,1)] transition-colors ${
              overBay ? 'border-amber-400' : 'border-stone-700'
            }`}
          >
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-black to-transparent" />
            <div className="absolute right-4 top-1/2 flex h-12 w-2.5 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-sm border border-stone-800 bg-stone-950">
              <span className="h-2 w-0.5 bg-yellow-600/40" />
              <span className="h-6 w-0.5 bg-yellow-600/40" />
            </div>
            <AnimatePresence mode="wait">
              {mountedProject ? (
                <motion.div
                  key={mountedProject.id}
                  initial={{ x: -320, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -320, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 17 }}
                  className="absolute inset-y-1 left-1 right-7 z-10 flex items-center rounded-sm border border-stone-500 bg-stone-700 p-2 shadow-xl"
                >
                  <button type="button" onClick={eject} title="Eject drive" aria-label="Eject drive" className="group absolute inset-y-0 left-0 flex w-5 items-center justify-center border-r border-stone-900 bg-stone-600 transition hover:bg-stone-500">
                    <span className="h-6 w-1 rounded-full bg-rose-500/60 transition group-hover:bg-rose-400" />
                  </button>
                  <div className="ml-6 min-w-0 flex-1 rounded border border-stone-600 bg-stone-900 px-2 py-1">
                    <span className="block truncate text-xs font-bold text-white">{mountedProject.name}</span>
                    <span className="font-mono text-[9px] text-amber-300">{mountedProject.tag}</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                  <span className={`rounded border-2 border-dashed px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest ${overBay ? 'animate-pulse border-amber-300 text-amber-200' : 'border-stone-600 text-stone-500'}`}>
                    {overBay ? 'LET GO TO INSERT' : 'DROP A DRIVE HERE'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="stone-panel rounded-xl px-4 py-3">
          <h3 className="mb-2 flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-widest text-purple-300">
            <HardDrive size={13} /> Storage Array
            <span className="ml-auto font-normal normal-case tracking-normal text-stone-500">{canDrag ? 'drag or Mount' : 'tap Mount'}</span>
          </h3>
          <div className="flex flex-col gap-2.5">
            {visible.map((p) => {
              const isVault = !!p.alwaysVisible;
              return (
                <DriveCard
                  key={p.id}
                  project={p}
                  mounted={activeProject === p.id}
                  collected={!isVault && game.mounted.includes(p.id)}
                  locked={isVault && !game.vaultOpen}
                  lockedNote={`LOCKED: ${game.relicsDone}/${game.quests.length} relics`}
                  canDrag={canDrag}
                  onMount={() => mountDrive(p.id)}
                  onHover={setHovered}
                  onDragStart={() => setHovered(null)}
                  onDrag={(pt) => setOverBay(hitsBay(pt))}
                  onDragEnd={(pt) => {
                    if (hitsBay(pt)) mountDrive(p.id);
                    setOverBay(false);
                  }}
                />
              );
            })}
            {visible.length === 0 && <p className="font-mono text-xs text-stone-500">No drives match.</p>}
          </div>
          {!game.vaultOpen && (
            <button type="button" onClick={game.skip} className="mt-2.5 font-mono text-[10px] text-stone-500 underline decoration-dotted underline-offset-2 hover:text-amber-300">
              In a hurry? Skip the game and unlock the vault
            </button>
          )}
        </div>
      </div>

      {/* Right: the screen, plain-English summary and a terminal drawer */}
      <div className="relative flex min-h-[420px] min-w-0 flex-col gap-3 lg:min-h-0">
        <ControlDeck filter={filter} onFilter={changeFilter} matching={matching} total={real.length} />
        <div className="crt relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border-4 border-stone-700 bg-[#0b0d14] shadow-[0_0_40px_rgba(56,189,248,.08)]">
          <div className="relative z-0 flex min-h-0 flex-1 flex-col p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 font-mono">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-black italic tracking-tighter text-[#38bdf8]">THE SCREEN</h3>
                <span className={`rounded border px-2 py-0.5 text-[10px] font-bold tracking-widest ${statusChip.cls}`}>{statusChip.text}</span>
              </div>
              <button
                type="button"
                onClick={toggleTerminal}
                aria-expanded={termOpen}
                className="relative flex items-center gap-1.5 rounded border border-stone-600 bg-stone-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-300 transition hover:border-amber-400 hover:text-amber-300"
              >
                <TerminalIcon size={12} /> Terminal
                {unread > 0 && !termOpen && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />}
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg border border-[#38bdf8]/20 bg-[#38bdf8]/5 p-3">
              {unlocked ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col items-center justify-center rounded-lg border border-rose-500/50 bg-rose-500/5 p-3 text-center">
                  <Lock className="mb-2 h-6 w-6 animate-pulse text-rose-400" />
                  <h4 className="mb-3 font-mono text-sm font-black uppercase tracking-[0.4em] text-rose-400">Vault open</h4>
                  <div className="w-full max-w-md rounded border border-rose-500/30 bg-stone-950/80 p-3 text-left font-mono text-xs text-slate-300">
                    <p className="mb-1 text-[#38bdf8]">$ cat resume.txt</p>
                    <p>NAME: {PROFILE.name}</p>
                    <p>FOCUS: Java, Python, Go, Spring Boot, AWS, AI/ML</p>
                    <p>EMAIL: {PROFILE.email}</p>
                    <p>PHONE: {PROFILE.phone}</p>
                  </div>
                  <a href={PROFILE.resume} download="Joshita_Krishna_Resume.pdf" className="mt-3 rounded border border-rose-400/60 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-rose-300 transition hover:bg-rose-500/15">
                    Download resume (PDF)
                  </a>
                </motion.div>
              ) : activeDiagram ? (
                <Suspense fallback={<p className="font-mono text-xs text-[#38bdf8]/70">Drawing diagram...</p>}>
                  <MermaidDiagram chart={activeDiagram} />
                </Suspense>
              ) : mountedProject ? (
                <div className="flex h-full items-center justify-center font-mono text-xs text-[#38bdf8]/70">
                  <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1 }}>Reading drive...</motion.span>
                </div>
              ) : hovered ? (
                <div className="flex h-full items-center gap-4">
                  {hovered.alwaysVisible ? (
                    <Lock className="h-14 w-14 flex-shrink-0 text-rose-400/80" />
                  ) : (
                    <ProjectArt project={hovered} className="hidden h-full max-h-56 w-44 flex-shrink-0 rounded-lg sm:block" />
                  )}
                  <div className="min-w-0">
                    <p className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[#38bdf8]/60">Peek</p>
                    <h4 className="mb-1 font-mono text-lg font-bold text-[#38bdf8]">{hovered.name}</h4>
                    <p className="text-sm leading-snug text-slate-300">
                      {hovered.alwaysVisible ? 'Locked. Win all five relics, then mount it to open my resume.' : hovered.short}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <HardDrive className="h-12 w-12 text-[#38bdf8]/30" />
                  <p className="font-mono text-sm text-[#38bdf8]/70">Nothing plugged in yet.</p>
                  <p className="max-w-xs text-xs text-slate-500">Pick a drive on the left and plug it into the bay. Hover a drive to peek at it first.</p>
                </div>
              )}
            </div>

            {mountedProject && !unlocked && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#38bdf8]/20 bg-black/30 px-4 py-3">
                <div className="min-w-0 flex-1 basis-64">
                  <p className="mb-0.5 font-mono text-[10px] uppercase tracking-widest text-[#38bdf8]/60">In plain English</p>
                  <p className="text-[13px] leading-snug text-slate-300">{mountedProject.humanDesc}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-mono text-xl font-black text-amber-300">
                      {mountedProject.impactValue}
                      <span className="text-sm">{mountedProject.impactUnit}</span>
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-slate-500">{mountedProject.impactLabel}</div>
                  </div>
                  <div className="flex gap-1.5">
                    {mountedProject.stack.map((id) => (
                      <span key={id} title={SKILLS.find((s) => s.id === id)?.name} className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-700 bg-stone-900">
                        <Logo id={id} size={16} onDark />
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {termOpen && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="stone-panel absolute inset-x-0 bottom-0 z-20 flex h-[min(20rem,70%)] flex-col rounded-xl p-4 shadow-[0_-12px_40px_rgba(0,0,0,.6)]"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">Terminal</h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  {COMMANDS.map((c) => (
                    <button key={c} type="button" onClick={() => runCommand(c)} className="rounded border border-stone-600 bg-stone-900 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-stone-300 transition hover:border-amber-400 hover:text-amber-300">
                      {c}
                    </button>
                  ))}
                  <button type="button" onClick={toggleTerminal} aria-label="Close terminal" className="ml-1 text-stone-500 hover:text-stone-200">
                    <X size={16} />
                  </button>
                </div>
              </div>
              <div ref={logRef} className="min-h-0 flex-1 space-y-1 overflow-y-auto rounded-lg bg-black/40 p-3 font-mono text-xs" role="log" aria-live="polite">
                {lines.map((line) => (
                  <motion.div
                    key={line.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: line.delay || 0 }}
                    className={`leading-relaxed ${line.type === 'input' ? 'font-bold text-[#38bdf8]' : line.type === 'error' ? 'text-rose-400' : line.type === 'system' ? 'italic text-stone-500' : 'text-stone-200'}`}
                  >
                    {line.type === 'input' && <span className="mr-2">&gt;</span>}
                    {line.text}
                  </motion.div>
                ))}
              </div>
              <form onSubmit={onSubmitCommand} className="mt-2 flex items-center gap-2 rounded-lg border border-stone-700 bg-black/50 px-3 py-1.5 font-mono text-xs focus-within:border-amber-400">
                <ChevronRight size={14} className="text-[#38bdf8]" />
                <input
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  aria-label="Terminal command"
                  placeholder='type a command, e.g. "help"'
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-stone-100 outline-none placeholder:text-stone-600"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
