import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

export interface Port {
  id: string;
  label: string;
  type: 'source' | 'destination';
}

interface PatchBayProps {
  sources: Port[];
  destinations: Port[];
  onConnect: (sourceId: string, destId: string) => void;
  onReset: () => void;
}

export const PatchBay: React.FC<PatchBayProps> = ({ sources, destinations, onConnect, onReset }) => {
  const [activeDrag, setActiveDrag] = useState<{ sourceId: string; x: number; y: number } | null>(null);
  const [connections, setConnections] = useState<{ sourceId: string; destId: string }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const portRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent, sourceId: string) => {
    e.preventDefault();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setActiveDrag({
        sourceId,
        x: clientX - rect.left,
        y: clientY - rect.top,
      });
    }
  };

  const handleDragMove = (e: MouseEvent | TouchEvent) => {
    if (!activeDrag || !containerRef.current) return;

    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

    const rect = containerRef.current.getBoundingClientRect();
    setActiveDrag({
      ...activeDrag,
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const handleDragEnd = (e: MouseEvent | TouchEvent) => {
    if (!activeDrag) return;

    const clientX = 'touches' in e ? e.changedTouches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.changedTouches[0].clientY : (e as MouseEvent).clientY;

    // Check if dropped over a destination port
    let droppedOnDestId: string | null = null;
    
    Object.entries(portRefs.current).forEach(([id, element]) => {
      if (element instanceof HTMLDivElement && destinations.find(d => d.id === id)) {
        const rect = element.getBoundingClientRect();
        if (
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom
        ) {
          droppedOnDestId = id;
        }
      }
    });

    if (droppedOnDestId) {
      // Remove existing connection for this source if any
      const newConnections = connections.filter(c => c.sourceId !== activeDrag.sourceId);
      newConnections.push({ sourceId: activeDrag.sourceId, destId: droppedOnDestId });
      setConnections(newConnections);
      onConnect(activeDrag.sourceId, droppedOnDestId);
    }

    setActiveDrag(null);
  };

  const handleReset = () => {
    setConnections([]);
    onReset();
  };

  useEffect(() => {
    if (activeDrag) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);
    } else {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [activeDrag, connections]);

  // Calculate coordinates for drawing lines
  const getPortCenter = (id: string) => {
    const el = portRefs.current[id];
    const container = containerRef.current;
    if (!el || !container) return { x: 0, y: 0 };

    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    return {
      x: elRect.left - containerRect.left + elRect.width / 2,
      y: elRect.top - containerRect.top + elRect.height / 2,
    };
  };

  return (
    <div className="relative w-full p-6 bg-zinc-900 rounded-xl border border-zinc-800 shadow-inner" ref={containerRef}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Tech Stack</h3>
        <button 
          onClick={handleReset}
          className="text-[10px] font-mono text-rose-500 hover:text-rose-400 uppercase tracking-widest border border-rose-900/50 hover:border-rose-500/50 px-2 py-1 rounded transition-colors"
        >
          RESET
        </button>
        <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Skills</h3>
      </div>

      <div className="flex justify-between relative z-10">
        {/* Sources */}
        <div className="flex flex-col gap-8">
          {sources.map(source => (
            <div key={source.id} className="flex items-center gap-4">
              <span className="text-sm font-mono text-zinc-400 w-24 text-right">{source.label}</span>
              <div
                ref={el => {
                  if (el) portRefs.current[source.id] = el;
                }}
                onMouseDown={(e) => handleDragStart(e, source.id)}
                onTouchStart={(e) => handleDragStart(e, source.id)}
                className="w-8 h-8 rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center cursor-grab active:cursor-grabbing shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] relative"
              >
                <div className="w-4 h-4 rounded-full bg-zinc-800 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                {/* Active indicator */}
                {connections.some(c => c.sourceId === source.id) && (
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-500 animate-pulse"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Destinations */}
        <div className="flex flex-col gap-8">
          {destinations.map(dest => (
            <div key={dest.id} className="flex items-center gap-4">
              <div
                ref={el => {
                  if (el) portRefs.current[dest.id] = el;
                }}
                className="w-8 h-8 rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] relative"
              >
                <div className="w-4 h-4 rounded-full bg-zinc-800 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                {connections.some(c => c.destId === dest.id) && (
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-500 animate-pulse"></div>
                )}
              </div>
              <span className="text-sm font-mono text-zinc-400 w-32">{dest.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SVG Canvas for Cables */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Established Connections */}
        {connections.map((conn, i) => {
          const start = getPortCenter(conn.sourceId);
          const end = getPortCenter(conn.destId);
          // Create a nice bezier curve
          const cp1x = start.x + (end.x - start.x) / 2;
          const cp1y = start.y;
          const cp2x = start.x + (end.x - start.x) / 2;
          const cp2y = end.y;
          
          return (
            <motion.path
              key={`${conn.sourceId}-${conn.destId}`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              d={`M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`}
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#glow)"
              className="drop-shadow-lg"
            />
          );
        })}

        {/* Active Drag Line */}
        {activeDrag && (
          <path
            d={`M ${getPortCenter(activeDrag.sourceId).x} ${getPortCenter(activeDrag.sourceId).y} C ${getPortCenter(activeDrag.sourceId).x + 50} ${getPortCenter(activeDrag.sourceId).y}, ${activeDrag.x - 50} ${activeDrag.y}, ${activeDrag.x} ${activeDrag.y}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="8 4"
            className="animate-[dash_1s_linear_infinite]"
          />
        )}
      </svg>
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -24; }
        }
      `}</style>
    </div>
  );
};
