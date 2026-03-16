import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../data';

interface DriveBayProps {
  projects: Project[];
  activeProject: string | null;
  onMountDrive: (id: string) => void;
}

const DriveCaddy = ({ project, isMounted, onEject, dragProps }: any) => {
  return (
    <motion.div
      layoutId={`drive-${project.id}`}
      {...dragProps}
      className={`relative bg-zinc-800 border border-zinc-600 rounded-sm flex-shrink-0 flex items-center p-1 shadow-xl ${
        isMounted ? 'w-full h-full' : 'w-48 h-12 cursor-grab active:cursor-grabbing'
      }`}
      style={{
        transformStyle: 'preserve-3d',
      }}
      whileDrag={{ 
        scale: 1.05, 
        rotateX: 15, 
        rotateY: -15, 
        z: 50,
        zIndex: 9999,
        boxShadow: "-10px 20px 30px rgba(0,0,0,0.5)",
        cursor: 'grabbing'
      }}
    >
      {/* Latch handle on the left */}
      <div className="w-4 h-full bg-zinc-700 border border-zinc-900 flex flex-col justify-between p-0.5 mr-2 rounded-sm z-10">
        <div 
          className={`w-full h-1/2 rounded-sm transition-colors ${isMounted ? 'bg-red-600 hover:bg-red-500 cursor-pointer shadow-[0_0_5px_rgba(220,38,38,0.5)]' : 'bg-zinc-500'}`} 
          onClick={isMounted ? onEject : undefined}
          title={isMounted ? "Eject Drive" : ""}
        ></div>
        <div className="w-full h-1/4 bg-zinc-900 rounded-sm"></div>
      </div>
      
      {/* Drive Body */}
      <div className="flex-1 flex flex-col justify-center overflow-hidden z-10">
        <div className="text-[10px] font-mono text-zinc-300 uppercase font-bold truncate">{project.name}</div>
        <div className="text-[8px] font-mono text-zinc-500 bg-zinc-900 px-1 rounded inline-block w-max mt-0.5 border border-zinc-800">{project.tag}</div>
      </div>
      
      {/* LEDs and Label */}
      <div className="w-8 h-full flex flex-col items-end justify-between py-0.5 z-10">
        <div className={`w-1.5 h-1.5 rounded-full ${isMounted ? 'bg-emerald-500 animate-pulse shadow-[0_0_5px_rgba(16,185,129,0.8)]' : 'bg-zinc-600'}`}></div>
        <div className="text-[6px] font-mono text-zinc-500">SSD</div>
      </div>

      {/* Metallic casing details */}
      <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-sm"></div>
      <div className="absolute right-2 top-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-black/20 pointer-events-none"></div>
    </motion.div>
  );
};

export const DriveBay: React.FC<DriveBayProps> = ({ projects, activeProject, onMountDrive }) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handleDragEnd = (event: any, info: any, projectId: string) => {
    setDraggingId(null);
    if (!slotRef.current) return;
    const slotRect = slotRef.current.getBoundingClientRect();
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
  };

  return (
    <div className="w-full h-48 bg-zinc-950 border-t border-zinc-800 p-4 flex flex-col relative z-30" style={{ perspective: 1000 }}>
      {/* SATA Slot */}
      <div className="w-full flex justify-center mb-6">
        <div
          ref={slotRef}
          className={`relative w-64 h-14 bg-black border-y-2 border-x border-zinc-800 rounded-sm overflow-hidden flex items-center shadow-inner transition-colors ${
            draggingId ? 'border-emerald-500/50 bg-zinc-900/30 shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]' : ''
          }`}
        >
          {/* Dark interior with guide rails */}
          <div className="absolute inset-0 flex flex-col justify-between py-1 px-0.5 opacity-50 pointer-events-none">
            <div className="w-full h-1 bg-gradient-to-b from-zinc-800 to-transparent"></div>
            <div className="w-full h-1 bg-gradient-to-t from-zinc-800 to-transparent"></div>
          </div>
          
          {/* SATA connector at the back */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-8 bg-zinc-800 border-l border-zinc-700 flex flex-col justify-center items-start pl-0.5 gap-0.5 opacity-80 pointer-events-none">
            <div className="w-1.5 h-0.5 bg-amber-500/50"></div>
            <div className="w-1.5 h-0.5 bg-amber-500/50"></div>
            <div className="w-1.5 h-0.5 bg-amber-500/50"></div>
            <div className="w-1.5 h-0.5 bg-amber-500/50"></div>
          </div>

          {/* Mounted Drive */}
          <AnimatePresence>
            {activeProject ? (
              <motion.div
                key="mounted-drive"
                className="w-full h-full z-10"
                initial={{ z: 100, x: -50, opacity: 0 }}
                animate={{ z: 0, x: 0, opacity: 1 }}
                exit={{ z: 100, x: -50, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <DriveCaddy 
                  project={projects.find(p => p.id === activeProject)!} 
                  isMounted 
                  onEject={() => onMountDrive('')} 
                />
              </motion.div>
            ) : (
              <motion.div 
                key="empty-slot"
                className="w-full text-center z-10 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="text-zinc-600 font-mono text-[10px] tracking-widest">BAY_01 [EMPTY]</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Drives */}
      <div className="flex gap-4 flex-wrap justify-center pb-4 items-end flex-1 px-4">
        <AnimatePresence>
          {projects.map((project) => {
            if (activeProject === project.id) return null;

            return (
              <DriveCaddy
                key={project.id}
                project={project}
                isMounted={false}
                dragProps={{
                  drag: true,
                  dragSnapToOrigin: true,
                  onDragStart: () => setDraggingId(project.id),
                  onDragEnd: (e: any, info: any) => handleDragEnd(e, info, project.id)
                }}
              />
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
