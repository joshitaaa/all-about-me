import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Settings, Power, Code, Cpu, FileCode2, Network, Server, Component, Lock, HardDrive } from 'lucide-react';
import { Project } from '../data';
import { TerminalLine } from './Terminal';
import { MermaidDiagram } from './MermaidDiagram';

interface HackerModeProps {
  projects: Project[];
  activeProject: string | null;
  hoveredProject: Project | null;
  lines: TerminalLine[];
  activeDiagram: string | null;
  isIdle: boolean;
  onModeToggle: () => void;
  onPatchConnect: (sourceId: string, destId: string) => void;
  onPatchReset: () => void;
  onMountDrive: (projectId: string) => void;
  onHoverProject: (projectId: string | null) => void;
}

export function HackerMode({ 
  projects, 
  activeProject,
  hoveredProject,
  lines,
  activeDiagram,
  isIdle,
  onModeToggle,
  onPatchConnect,
  onPatchReset,
  onMountDrive,
  onHoverProject
}: HackerModeProps) {
  const [time, setTime] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const cpuSlotRef = useRef<HTMLDivElement>(null);
  const [isHoveringSlot, setIsHoveringSlot] = useState(false);
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);

  useEffect(() => {
    setVisibleLines(lines);
  }, [lines]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleLines, activeDiagram, hoveredProject]);

  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(`UTC: ${now.getUTCHours().toString().padStart(2, '0')}:${now.getUTCMinutes().toString().padStart(2, '0')}:${now.getUTCSeconds().toString().padStart(2, '0')}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDriveDrop = (event: any, info: any, projectId: string) => {
    if (!cpuSlotRef.current) return;
    const slotRect = cpuSlotRef.current.getBoundingClientRect();
    const dropX = info.point.x;
    const dropY = info.point.y;

    if (
      dropX >= slotRect.left &&
      dropX <= slotRect.right &&
      dropY >= slotRect.top &&
      dropY <= slotRect.bottom
    ) {
      onMountDrive(projectId);
    }
    setIsHoveringSlot(false);
  };

  return (
    <div className="bg-[#1e1e2e] font-sans text-slate-100 overflow-hidden h-screen flex flex-col">
      <header className="flex items-center justify-between border-b border-[#a855f7]/20 px-6 py-3 bg-[#1e1e2e] z-20">
        <div className="flex items-center gap-4">
          <div className="text-[#a855f7]">
            <Terminal className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-slate-100 text-lg font-bold tracking-widest uppercase">System_Architect_v2.4</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]"></span>
              <p className="text-xs text-slate-400 font-mono">CONNECTION: ENCRYPTED // NODE_042</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex bg-slate-900/50 rounded-lg p-1 border border-slate-800">
            <button onClick={onModeToggle} className="px-4 py-1.5 rounded text-slate-500 text-xs font-bold uppercase tracking-tighter hover:text-slate-300 transition-colors">Human</button>
            <button className="px-4 py-1.5 rounded bg-[#a855f7] text-white text-xs font-bold uppercase tracking-tighter">Hacker</button>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-[#a855f7] transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button onClick={onModeToggle} className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-red-500 hover:bg-red-500/10 transition-colors">
              <Power className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 flex overflow-hidden p-4 gap-4">
        <aside className="w-1/3 bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #a855f7 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          <div className="flex flex-col gap-2 relative z-10">
            <h3 className="text-[#a855f7] text-sm font-black tracking-widest uppercase border-b border-[#a855f7]/20 pb-2">Logic Patch-Bay</h3>
            <p className="text-slate-500 text-xs font-mono">SIGNAL_ROUTING_CONTROL</p>
          </div>
          <div className="grid grid-cols-2 gap-8 py-4 relative z-10">
            <div className="flex flex-col gap-6">
              <div className="group flex items-center justify-between bg-[#11111b]/60 p-3 rounded-lg border border-slate-700 hover:border-[#38bdf8] transition-all cursor-pointer" onClick={() => onPatchConnect('src-python', 'dst-api')}>
                <div className="flex items-center gap-3">
                  <Code className="text-[#38bdf8] w-5 h-5" />
                  <span className="text-xs font-mono font-bold">PYTHON_01</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center shadow-inner group-hover:border-[#38bdf8]/50 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#38bdf8]/50"></div>
                </div>
              </div>
              <div className="group flex items-center justify-between bg-[#11111b]/60 p-3 rounded-lg border border-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.1)] cursor-pointer" onClick={() => onPatchConnect('src-rust', 'dst-sys')}>
                <div className="flex items-center gap-3">
                  <Cpu className="text-[#38bdf8] w-5 h-5" />
                  <span className="text-xs font-mono font-bold">RUST_CORE</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-[#38bdf8] flex items-center justify-center shadow-[inset_0_0_5px_rgba(56,189,248,0.5)]">
                  <div className="w-2 h-2 rounded-full bg-[#38bdf8]"></div>
                </div>
              </div>
              <div className="group flex items-center justify-between bg-[#11111b]/60 p-3 rounded-lg border border-slate-700 hover:border-[#38bdf8] transition-all cursor-pointer" onClick={() => onPatchConnect('src-ts', 'dst-test')}>
                <div className="flex items-center gap-3">
                  <FileCode2 className="text-[#38bdf8] w-5 h-5" />
                  <span className="text-xs font-mono font-bold">TS_ENGINE</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center group-hover:border-[#38bdf8]/50 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#38bdf8]/50"></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="p-4 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center gap-2 hover:border-[#a855f7]/50 transition-colors cursor-pointer" onClick={onPatchReset}>
                <div className="w-12 h-12 rounded-full bg-[#a855f7]/20 flex items-center justify-center text-[#a855f7]">
                  <Network className="w-8 h-8" />
                </div>
                <span className="text-[10px] text-slate-500 font-mono text-center">RESET_PATCH_BAY</span>
              </div>
            </div>
          </div>

          {/* CPU Reader Slot */}
          <div className="flex flex-col gap-2 relative z-10 mt-4 flex-1">
            <h3 className="text-[#a855f7] text-sm font-black tracking-widest uppercase border-b border-[#a855f7]/20 pb-2 flex justify-between items-center">
              <span>Drive Bay 01</span>
              <div className="flex gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${activeProject ? 'bg-[#38bdf8] animate-pulse shadow-[0_0_8px_#38bdf8]' : 'bg-slate-700'}`}></div>
                <div className={`w-1.5 h-1.5 rounded-full ${!activeProject ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b]' : 'bg-slate-700'}`}></div>
              </div>
            </h3>
            <div 
              ref={cpuSlotRef}
              className={`mt-2 relative h-28 w-full bg-[#181825] border-y-4 border-x-8 border-slate-800 rounded-sm shadow-[inset_0_10px_20px_rgba(0,0,0,1)] overflow-hidden transition-colors ${isHoveringSlot ? 'border-slate-600' : ''}`}
            >
              {/* Slot interior details */}
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-black to-transparent opacity-80"></div>
              <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black to-transparent opacity-80"></div>
              <div className="absolute left-4 inset-y-0 w-1 bg-slate-900 shadow-[inset_1px_0_2px_rgba(0,0,0,1)]"></div>
              <div className="absolute right-4 inset-y-0 w-1 bg-slate-900 shadow-[inset_-1px_0_2px_rgba(0,0,0,1)]"></div>
              
              {/* SATA Connector at the back */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 w-3 h-16 bg-slate-950 border border-slate-900 rounded-sm flex flex-col justify-center items-center gap-1">
                <div className="w-0.5 h-3 bg-yellow-600/30"></div>
                <div className="w-0.5 h-8 bg-yellow-600/30"></div>
              </div>
              
              <AnimatePresence mode="wait">
                {activeProject ? (
                  <motion.div
                    key="mounted"
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -300, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    className="absolute inset-y-1 left-1 right-6 bg-slate-800 border border-slate-600 rounded-sm shadow-xl flex items-center p-2 z-10"
                  >
                    {/* Drive Handle / Latch */}
                    <div 
                      className="absolute left-0 inset-y-0 w-6 bg-slate-700 border-r border-slate-900 flex items-center justify-center cursor-pointer hover:bg-slate-600 transition-colors group" 
                      onClick={() => onMountDrive('')}
                      title="Eject Drive"
                    >
                      <div className="w-1 h-8 bg-red-500/50 rounded-full group-hover:bg-red-500 group-hover:shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all"></div>
                    </div>
                    
                    {/* Drive Label */}
                    <div className="ml-8 flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8px] font-mono text-slate-400 tracking-widest">ENTERPRISE SSD // 4TB</span>
                        <div className="flex gap-1.5">
                          <div className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-pulse shadow-[0_0_5px_#38bdf8]"></div>
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_5px_#3b82f6]"></div>
                        </div>
                      </div>
                      <div className="bg-slate-900 px-2 py-1.5 rounded border border-slate-700">
                        <span className="text-xs font-bold text-white truncate block">{projects.find(p => p.id === activeProject)?.name.toUpperCase()}</span>
                        <span className="text-[9px] text-[#38bdf8] font-mono">VOL: {activeProject.substring(0, 8).toUpperCase()}</span>
                      </div>
                    </div>
                    
                    {/* Drive details */}
                    <div className="ml-4 flex flex-col gap-1.5 opacity-40 mr-2">
                      <div className="w-6 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-4 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-8 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-5 h-0.5 bg-slate-400 rounded-full"></div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0"
                  >
                    <span className={`text-[10px] font-mono text-center transition-colors tracking-widest ${isHoveringSlot ? 'text-[#38bdf8] animate-pulse' : 'text-slate-700'}`}>
                      {isHoveringSlot ? 'INSERT_DRIVE_NOW' : 'BAY_01_EMPTY'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>


        </aside>
        <section className="flex-1 bg-[#11111b] rounded-xl border-4 border-slate-800 relative overflow-hidden flex flex-col">
          <div className="crt-overlay absolute inset-0 z-10"></div>
          <div className="scanline"></div>
          <div className="p-6 relative z-0">
            <div className="flex justify-between items-start mb-8">
              <div className="font-mono">
                <h1 className="text-[#38bdf8] text-3xl font-black italic tracking-tighter mb-1">SYSTEM_HEARTBEAT</h1>
                <div className="flex items-center gap-3">
                  <div className="px-2 py-0.5 bg-[#38bdf8]/10 border border-[#38bdf8]/30 text-[#38bdf8] text-xs">98% UPTIME</div>
                  <div className="text-slate-500 text-[10px]">
                    {isIdle ? <span className="text-amber-500 animate-pulse">IDLE_HEARTBEAT</span> : <span>PROCESSING</span>}
                  </div>
                </div>
              </div>
              <div className="text-right font-mono text-[#38bdf8]/40 text-xs">
                <p>{time}</p>
                <p>UPTIME: {formatUptime(uptime)}</p>
              </div>
            </div>
            <div className="mb-8">
              <p className="text-slate-400 text-xs font-mono mb-4 uppercase tracking-[0.3em]">Live Logic Flow Diagram</p>
              <div className="relative bg-[#38bdf8]/5 border border-[#38bdf8]/20 rounded-lg p-8 h-64 overflow-hidden">
                {activeDiagram ? (
                  <div className="w-full h-full">
                    <MermaidDiagram chart={activeDiagram} />
                  </div>
                ) : (
                  <svg className="w-full h-full" viewBox="0 0 400 200">
                    <rect fill="none" height="40" stroke="#38bdf8" strokeWidth="2" width="80" x="10" y="80"></rect>
                    <text fill="#38bdf8" fontFamily="monospace" fontSize="10" textAnchor="middle" x="50" y="105">GATEWAY</text>
                    <path d="M90 100 L140 100" markerEnd="url(#arrow)" stroke="#38bdf8" strokeWidth="1.5"></path>
                    <rect fill="none" height="40" stroke="#38bdf8" strokeWidth="2" width="80" x="140" y="30"></rect>
                    <text fill="#38bdf8" fontFamily="monospace" fontSize="10" textAnchor="middle" x="180" y="55">AUTH_SRV</text>
                    <rect fill="none" height="40" stroke="#38bdf8" strokeWidth="2" width="80" x="140" y="130"></rect>
                    <text fill="#38bdf8" fontFamily="monospace" fontSize="10" textAnchor="middle" x="180" y="155">DATA_SRV</text>
                    <path d="M220 50 L270 80" stroke="#38bdf8" strokeWidth="1.5"></path>
                    <path d="M220 150 L270 120" stroke="#38bdf8" strokeWidth="1.5"></path>
                    <circle cx="310" cy="100" fill="none" r="30" stroke="#38bdf8" strokeDasharray="4" strokeWidth="2"></circle>
                    <text fill="#38bdf8" fontFamily="monospace" fontSize="10" textAnchor="middle" x="310" y="105">RUST_CORE</text>
                  </svg>
                )}
              </div>
            </div>
            <div className="font-mono text-slate-300 text-xs space-y-1 h-32 overflow-y-auto">
              {visibleLines.map((line) => (
                <motion.div
                  key={line.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: line.delay || 0 }}
                  className={`mb-1 leading-relaxed ${
                    line.type === 'input'
                      ? 'text-[#38bdf8] font-bold'
                      : line.type === 'error'
                      ? 'text-rose-500'
                      : line.type === 'system'
                      ? 'text-zinc-500 italic'
                      : 'text-slate-300'
                  }`}
                >
                  {line.type === 'input' && <span className="mr-2 text-[#38bdf8]">&gt;</span>}
                  {line.text}
                </motion.div>
              ))}
              
              {hoveredProject && !activeDiagram && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 border border-[#38bdf8]/30 bg-[#38bdf8]/5 rounded-lg p-4"
                >
                  <div className="flex items-center gap-3 mb-2 border-b border-[#38bdf8]/30 pb-2">
                    <div className="w-2 h-2 bg-[#38bdf8] animate-pulse"></div>
                    <h3 className="text-[#38bdf8] font-bold tracking-widest uppercase">DRIVE PREVIEW: {hoveredProject.tag}</h3>
                  </div>
                  <p className="text-slate-400 mb-2">{hoveredProject.hackerDesc}</p>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">
                    [ DRAG DRIVE TO SLOT TO MOUNT AND RENDER ARCHITECTURE ]
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} className="h-4"></div>
              <div className="flex items-center text-[#38bdf8]">
                <span className="mr-2">&gt;</span>
                <motion.div
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  className="w-2.5 h-4 bg-[#38bdf8]"
                ></motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="h-48 px-6 pb-6 relative z-50">
        <div className="flex items-center gap-4 mb-3">
          <HardDrive className="text-[#a855f7] w-4 h-4" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Storage Array // Available Drives</span>
        </div>
        <div className="flex gap-6 flex-wrap pb-4 px-2">
          {projects.map((project, index) => {
            const colors = ['#a855f7', '#38bdf8', '#334155'];
            const color = colors[index % colors.length];
            const isOffline = color === '#334155';
            const status = isOffline ? 'OFFLINE' : (index % 2 === 0 ? 'SYNCING...' : 'READY');
            const isMounted = activeProject === project.id;
            
            return (
              <motion.div 
                key={project.id} 
                drag={!isMounted}
                dragSnapToOrigin
                onDragStart={() => setIsHoveringSlot(true)}
                onDragEnd={(e, info) => handleDriveDrop(e, info, project.id)}
                whileDrag={{ 
                  scale: 1.05, 
                  rotateX: 15, 
                  rotateY: -15, 
                  z: 50,
                  zIndex: 9999,
                  boxShadow: "-15px 25px 40px rgba(0,0,0,0.6)",
                  cursor: 'grabbing' 
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`min-w-[220px] h-24 bg-slate-800 border border-slate-600 rounded-sm shadow-[8px_8px_0px_rgba(0,0,0,0.9)] flex items-center p-2 transition-colors ${isMounted ? 'opacity-20 pointer-events-none grayscale' : 'cursor-grab hover:bg-slate-700'}`} 
                onMouseEnter={() => onHoverProject(project.id)}
                onMouseLeave={() => onHoverProject(null)}
              >
                {/* Drive Handle */}
                <div className="w-6 h-full bg-slate-700 border-r border-slate-900 flex items-center justify-center rounded-l-sm">
                  <div className="w-1 h-8 bg-slate-500 rounded-full"></div>
                </div>
                
                {/* Drive Body */}
                <div className="ml-3 flex-1 flex flex-col justify-between h-full py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-white font-bold text-xs tracking-tight">{project.name.toUpperCase().replace(/\s+/g, '_')}</h4>
                      <p className="text-[9px] text-slate-400 font-mono mt-0.5">VOL: {project.id.substring(0, 8).toUpperCase()}</p>
                    </div>
                    <div style={{ color: isOffline ? color : `${color}88` }}>
                      <HardDrive className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <div className="mt-2 flex items-center justify-between bg-slate-900 px-2 py-1.5 rounded border border-slate-700">
                    <div className="flex gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 5px ${color}` }}></div>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: isOffline ? color : (index % 2 === 0 ? color : '#334155') }}></div>
                    </div>
                    <span className="text-[8px] text-slate-400 font-mono tracking-widest">{isMounted ? 'MOUNTED' : status}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
