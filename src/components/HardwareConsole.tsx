import React from 'react';
import { PatchBay, Port } from './PatchBay';
import { ModeToggle } from './ModeToggle';

interface HardwareConsoleProps {
  onPatchConnect: (sourceId: string, destId: string) => void;
  onPatchReset: () => void;
  mode: 'hacker' | 'human';
  onModeToggle: () => void;
}

export const HardwareConsole: React.FC<HardwareConsoleProps> = ({
  onPatchConnect,
  onPatchReset,
  mode,
  onModeToggle,
}) => {
  const sources: Port[] = [
    { id: 'src-python', label: 'Python', type: 'source' },
    { id: 'src-rust', label: 'Rust', type: 'source' },
    { id: 'src-ts', label: 'TypeScript', type: 'source' },
    { id: 'src-go', label: 'Go', type: 'source' },
  ];

  const destinations: Port[] = [
    { id: 'dst-test', label: 'Test Coverage', type: 'destination' },
    { id: 'dst-api', label: 'API Design', type: 'destination' },
    { id: 'dst-data', label: 'Data Pipelines', type: 'destination' },
    { id: 'dst-sys', label: 'Systems Prog', type: 'destination' },
  ];

  return (
    <div className="w-full h-full bg-zinc-900 border-r border-zinc-800 flex flex-col p-6 overflow-y-auto custom-scrollbar">
      {/* Header / Branding */}
      <div className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl font-bold font-mono text-zinc-100 uppercase tracking-widest">
            System Architect
          </h1>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mt-1">
            Control Panel v1.0
          </p>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></div>
          <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
          <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="mb-10">
        <ModeToggle mode={mode} onToggle={onModeToggle} />
      </div>

      {/* Logic Patch Bay */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-mono text-zinc-300 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1 h-4 bg-emerald-500 inline-block"></span>
            Logic Patch-Bay
          </h2>
          <span className="text-[10px] font-mono text-zinc-500 uppercase bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
            Drag to connect
          </span>
        </div>
        <PatchBay sources={sources} destinations={destinations} onConnect={onPatchConnect} onReset={onPatchReset} />
      </div>
      
      {/* Footer / Warning */}
      <div className="mt-8 pt-4 border-t border-zinc-800 flex items-start gap-3">
        <div className="w-8 h-8 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-center flex-shrink-0">
          <span className="text-amber-500 font-mono text-xs font-bold">!</span>
        </div>
        <p className="text-[10px] font-mono text-zinc-500 uppercase leading-relaxed">
          WARNING: Unauthorized patching may result in system instability. Ensure all logic gates are properly grounded before execution.
        </p>
      </div>
    </div>
  );
};
