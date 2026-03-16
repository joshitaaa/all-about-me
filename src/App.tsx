import React, { useState, useEffect, useRef } from 'react';
import { Terminal, TerminalLine } from './components/Terminal';
import { HardwareConsole } from './components/HardwareConsole';
import { DriveBay } from './components/DriveBay';
import { HumanMode } from './components/HumanMode';
import { HackerMode } from './components/HackerMode';
import { PROJECTS } from './data';

const INITIAL_LINES: TerminalLine[] = [
  { id: 'init-1', text: 'SYSTEM BOOT SEQUENCE INITIATED...', type: 'system' },
  { id: 'init-2', text: 'LOADING KERNEL MODULES [OK]', type: 'system', delay: 0.5 },
  { id: 'init-3', text: 'MOUNTING VIRTUAL FILE SYSTEM [OK]', type: 'system', delay: 1.0 },
  { id: 'init-4', text: 'ESTABLISHING SECURE CONNECTION [OK]', type: 'system', delay: 1.5 },
  { id: 'init-5', text: 'WELCOME TO SYS.ARCH.TERM v2.4.1', type: 'output', delay: 2.0 },
  { id: 'init-6', text: 'AWAITING INPUT...', type: 'system', delay: 2.5 },
];

export default function App() {
  const [mode, setMode] = useState<'hacker' | 'human'>('hacker');
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [activeDiagram, setActiveDiagram] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<{ sourceId: string; destId: string } | null>(null);
  const [isIdle, setIsIdle] = useState(true);
  const idleTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetIdleTimer = () => {
    setIsIdle(false);
    if (idleTimeoutRef.current) {
      clearTimeout(idleTimeoutRef.current);
    }
    idleTimeoutRef.current = setTimeout(() => {
      setIsIdle(true);
    }, 5000);
  };

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current);
    };
  }, []);

  const addLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    resetIdleTimer();
    const linesWithIds = newLines.map((line, index) => ({
      ...line,
      id: `line-${Date.now()}-${index}`,
    }));
    setLines((prev) => [...prev, ...linesWithIds]);
  };

  const handlePatchConnect = (sourceId: string, destId: string) => {
    setActiveDiagram(null);
    setActiveProject(null);
    setActiveFilter({ sourceId, destId });

    const sourceMap: Record<string, string> = {
      'src-rust': 'Rust',
      'src-python': 'Python',
      'src-ts': 'TypeScript',
      'src-go': 'Go',
    };

    const destMap: Record<string, string> = {
      'dst-test': 'Test Coverage',
      'dst-api': 'API Design',
      'dst-data': 'Data Pipelines',
      'dst-sys': 'Systems Prog',
    };

    const lang = sourceMap[sourceId] || 'Unknown';
    const skill = destMap[destId] || 'Unknown';

    // Filter projects based on connection
    const filtered = PROJECTS.filter(p => p.tech.includes(sourceId) && p.skills.includes(destId));

    addLines([
      { text: `PATCH_CONNECT --source=${lang} --dest=${skill}`, type: 'input' },
      { text: `[CONFIG] Environment optimized for ${lang} + ${skill}. ${filtered.length} Projects identified.`, type: 'output', delay: 0.5 },
    ]);
  };

  const handlePatchReset = () => {
    setActiveFilter(null);
    addLines([
      { text: `PATCH_RESET --all`, type: 'input' },
      { text: `[CONFIG] Environment reset. All projects available.`, type: 'output', delay: 0.5 },
    ]);
  };

  const handleMountDrive = (projectId: string) => {
    if (activeProject === projectId) return;
    
    setActiveProject(projectId);
    setActiveDiagram(null);

    const proj = PROJECTS.find(p => p.id === projectId);
    if (!proj) return;

    addLines([
      { text: `Mounting_Drive::${proj.tag}...`, type: 'input' },
      { text: `[OK] Reading partition table...`, type: 'system', delay: 0.5 },
      { text: `[OK] Executing ${proj.name} logic core...`, type: 'output', delay: 1.0 },
    ]);

    setTimeout(() => {
      setActiveDiagram(proj.diagram);
    }, 1500);
  };

  const handleModeToggle = () => {
    setMode(prev => prev === 'hacker' ? 'human' : 'hacker');
  };

  const filteredProjects = activeFilter 
    ? PROJECTS.filter(p => p.tech.includes(activeFilter.sourceId) && p.skills.includes(activeFilter.destId))
    : PROJECTS;

  const hoveredProjectData = hoveredProject ? PROJECTS.find(p => p.id === hoveredProject) || null : null;

  if (mode === 'human') {
    return (
      <div className="relative">
        <HumanMode projects={PROJECTS} onModeToggle={handleModeToggle} />
      </div>
    );
  }

  return (
    <HackerMode 
      projects={PROJECTS} 
      activeProject={activeProject}
      hoveredProject={hoveredProjectData}
      lines={lines}
      activeDiagram={activeDiagram}
      isIdle={isIdle}
      onModeToggle={handleModeToggle} 
      onPatchConnect={handlePatchConnect}
      onPatchReset={handlePatchReset}
      onMountDrive={handleMountDrive}
      onHoverProject={setHoveredProject}
    />
  );
}
