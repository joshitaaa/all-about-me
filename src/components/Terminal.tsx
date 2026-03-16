import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MermaidDiagram } from './MermaidDiagram';
import { Project } from '../data';

export interface TerminalLine {
  id: string;
  text: string;
  type: 'input' | 'output' | 'system' | 'error';
  delay?: number;
}

interface TerminalProps {
  lines: TerminalLine[];
  activeDiagram: string | null;
  isIdle: boolean;
  hoveredProject: Project | null;
}

export const Terminal: React.FC<TerminalProps> = ({ lines, activeDiagram, isIdle, hoveredProject }) => {
  const bottomRef = useRef<HTMLDivElement>(null);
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

  return (
    <div className="relative w-full h-full bg-zinc-950 text-emerald-500 font-mono overflow-hidden flex flex-col crt crt-flicker">
      {/* Scanlines overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none opacity-20 z-10"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-20"></div>

      {/* Header / Status Bar */}
      <div className="flex justify-between items-center px-4 py-2 border-b border-emerald-900/50 bg-zinc-950/80 z-30 text-xs text-emerald-700 uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span>SYS.ARCH.TERM v2.4.1</span>
        </div>
        <div>
          {isIdle ? (
            <span className="text-amber-500 animate-pulse">IDLE_HEARTBEAT</span>
          ) : (
            <span>PROCESSING</span>
          )}
        </div>
        <div>UPTIME: {formatUptime(uptime)}</div>
      </div>

      {/* Terminal Content Area */}
      <div className="flex-1 overflow-y-auto p-6 z-30 relative flex flex-col">
        <div className="flex-1">
          {visibleLines.map((line) => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: line.delay || 0 }}
              className={`mb-2 leading-relaxed ${
                line.type === 'input'
                  ? 'text-emerald-400 font-bold'
                  : line.type === 'error'
                  ? 'text-rose-500'
                  : line.type === 'system'
                  ? 'text-zinc-500 italic'
                  : 'text-emerald-300/80'
              }`}
            >
              {line.type === 'input' && <span className="mr-2 text-emerald-600">&gt;</span>}
              {line.text}
            </motion.div>
          ))}
          
          {hoveredProject && !activeDiagram && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 border border-emerald-900/50 bg-zinc-900/80 rounded-lg p-6 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
            >
              <div className="flex items-center gap-3 mb-4 border-b border-emerald-900/50 pb-2">
                <div className="w-2 h-2 bg-emerald-500 animate-pulse"></div>
                <h3 className="text-emerald-400 font-bold tracking-widest uppercase">LIVE PREVIEW: {hoveredProject.tag}</h3>
              </div>
              <p className="text-emerald-300/80 mb-4">{hoveredProject.hackerDesc}</p>
              <div className="text-xs text-zinc-500 uppercase tracking-widest">
                [ CLICK BLADE TO MOUNT AND RENDER ARCHITECTURE ]
              </div>
            </motion.div>
          )}

          {activeDiagram && !hoveredProject && (
            <div className="mt-8 border border-emerald-900/50 bg-zinc-950/50 rounded-lg p-4 h-96">
              <MermaidDiagram chart={activeDiagram} />
            </div>
          )}
          <div ref={bottomRef} className="h-4"></div>
        </div>

        {/* Input Cursor */}
        <div className="mt-4 flex items-center text-emerald-500">
          <span className="mr-2">&gt;</span>
          <motion.div
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
            className="w-2.5 h-5 bg-emerald-500"
          ></motion.div>
        </div>
      </div>
    </div>
  );
};
