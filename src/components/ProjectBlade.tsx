import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import { Project } from '../data';
import { MermaidDiagram } from './MermaidDiagram';
import { Camera, Cpu, Activity, Zap } from 'lucide-react';

interface ProjectBladeProps {
  project: Project;
  isActive: boolean;
  onActivate: () => void;
}

export const ProjectBlade: React.FC<ProjectBladeProps> = ({ project, isActive, onActivate }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Parallax state
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt-based parallax: -5 to 5 degrees
    setRotateX(((y - centerY) / centerY) * -5);
    setRotateY(((x - centerX) / centerX) * 5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Oscilloscope state
  const [isHoveringMetric, setIsHoveringMetric] = useState(false);

  return (
    <motion.div
      ref={cardRef}
      className={`relative flex-shrink-0 cursor-grab active:cursor-grabbing preserve-3d transition-all duration-500 ${
        isActive ? 'w-[600px] h-[700px] z-50' : 'w-24 h-[600px] z-10 hover:w-32'
      }`}
      style={{
        perspective: 2000,
      }}
      layout
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(e, info) => {
        if (!isActive && info.offset.x < -50) {
          onActivate();
        }
      }}
      onClick={() => {
        if (!isActive) onActivate();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="w-full h-full bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl flex relative preserve-3d origin-left"
        animate={{
          rotateY: isActive ? rotateY : 25,
          rotateX: isActive ? rotateX : 0,
          x: isActive ? 0 : 0,
          z: isActive ? 50 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Blade Edge (Always visible) */}
        <div className="w-24 h-full bg-slate-800 border-r border-slate-700 flex flex-col items-center py-8 z-50 flex-shrink-0">
          <div className="w-12 h-2 bg-slate-950 rounded-full border border-slate-700 mb-8 flex justify-center items-center">
            <div className="w-6 h-0.5 bg-slate-600 rounded-full"></div>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <h3 className="text-slate-300 font-mono text-xl font-bold -rotate-90 whitespace-nowrap tracking-widest uppercase">
              {project.name}
            </h3>
          </div>

          <div className="mt-auto flex flex-col gap-4 items-center">
            <span className="text-[10px] font-mono text-slate-500 -rotate-90 mb-4">{project.tag}</span>
            {/* Status LEDs */}
            <div className="flex flex-col gap-2">
              <motion.div 
                className="w-3 h-3 rounded-full"
                animate={{
                  backgroundColor: isActive ? '#10b981' : '#f59e0b',
                  boxShadow: isActive ? '0 0 10px #10b981' : '0 0 5px #f59e0b'
                }}
              />
              <motion.div 
                className="w-3 h-3 rounded-full"
                animate={{
                  backgroundColor: isActive ? '#10b981' : '#f59e0b',
                  boxShadow: isActive ? '0 0 10px #10b981' : '0 0 5px #f59e0b'
                }}
              />
            </div>
          </div>
        </div>

        {/* Main Card Content (Visible when active) */}
        <AnimatePresence>
          {isActive && (
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex-1 p-8 flex flex-col relative preserve-3d overflow-y-auto custom-scrollbar"
            >
              {/* Parallax Top Layer */}
              <motion.div 
                className="relative z-30 mb-6"
                style={{ transform: 'translateZ(60px)' }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Cpu className="text-emerald-500 w-6 h-6" />
                  <h2 className="text-4xl font-serif font-bold text-white tracking-tight">{project.name}</h2>
                </div>
                <p className="text-slate-400 font-sans text-lg leading-relaxed max-w-md">{project.humanDesc}</p>
              </motion.div>

              {/* Blueprint Shutter Reveal */}
              <motion.div 
                className="flex-1 min-h-[300px] relative overflow-hidden rounded-xl border-2 border-slate-700 bg-slate-950 cursor-pointer group mb-6"
                style={{ transform: 'translateZ(30px)' }}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsRevealed(!isRevealed);
                }}
              >
                {/* Sketch Layer */}
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="w-full h-full border-2 border-dashed border-slate-600/50 rounded-lg flex flex-col items-center justify-center text-slate-500 group-hover:border-emerald-500/50 group-hover:text-emerald-500 transition-colors">
                    <Camera className="w-16 h-16 mb-4 opacity-50" />
                    <span className="font-mono text-sm tracking-widest uppercase">CONCEPT_SKETCH.dwg</span>
                    <span className="text-[10px] mt-2 opacity-50">CLICK TO OPEN SHUTTER</span>
                  </div>
                </div>

                {/* Shutter Wipe Layer */}
                <motion.div 
                  className="absolute inset-0 bg-slate-900 flex items-center justify-center p-4 z-10"
                  initial={false}
                  animate={{
                    clipPath: isRevealed 
                      ? 'circle(150% at 50% 50%)' 
                      : 'circle(0% at 50% 50%)'
                  }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-full h-full overflow-hidden bg-slate-950 rounded-lg border border-slate-800 p-4">
                    <MermaidDiagram chart={project.diagram} />
                  </div>
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/30">
                    LIVE_SCHEMATIC
                  </div>
                </motion.div>
              </motion.div>

              {/* Oscilloscope Data Stream */}
              <motion.div 
                className="relative mt-auto"
                style={{ transform: 'translateZ(40px)' }}
                onMouseEnter={() => setIsHoveringMetric(true)}
                onMouseLeave={() => setIsHoveringMetric(false)}
              >
                <div className="bg-slate-800/80 rounded-xl p-6 relative overflow-hidden group">
                  
                  {/* Oscilloscope Border */}
                  <div className="absolute inset-0 pointer-events-none">
                    <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 400 100">
                      {/* Static Border */}
                      <rect 
                        x="1" y="1" width="398" height="98" 
                        rx="11" 
                        fill="none" 
                        stroke="#334155" 
                        strokeWidth="2"
                        className={`transition-opacity duration-300 ${isHoveringMetric ? 'opacity-0' : 'opacity-100'}`}
                      />
                      
                      {/* Animated Oscilloscope Border */}
                      <motion.path
                        d="M 12 1 L 388 1 A 11 11 0 0 1 399 12 L 399 88 A 11 11 0 0 1 388 99 L 12 99 A 11 11 0 0 1 1 88 L 1 12 A 11 11 0 0 1 12 1 Z"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        className={`transition-opacity duration-300 ${isHoveringMetric ? 'opacity-100' : 'opacity-0'}`}
                        initial={false}
                        animate={{
                          d: isHoveringMetric 
                            ? [
                                // Start chaotic
                                "M 12 1 Q 50 -10 100 10 T 200 -5 T 300 15 T 388 1 A 11 11 0 0 1 399 12 L 399 88 A 11 11 0 0 1 388 99 Q 300 110 200 90 T 100 105 T 12 99 A 11 11 0 0 1 1 88 L 1 12 A 11 11 0 0 1 12 1 Z",
                                // Stabilize to perfect sine wave on top and bottom
                                "M 12 1 Q 35 -5 58 1 T 104 1 T 150 1 T 196 1 T 242 1 T 288 1 T 334 1 T 388 1 A 11 11 0 0 1 399 12 L 399 88 A 11 11 0 0 1 388 99 Q 334 105 288 99 T 196 99 T 104 99 T 12 99 A 11 11 0 0 1 1 88 L 1 12 A 11 11 0 0 1 12 1 Z",
                                "M 12 1 Q 35 7 58 1 T 104 1 T 150 1 T 196 1 T 242 1 T 288 1 T 334 1 T 388 1 A 11 11 0 0 1 399 12 L 399 88 A 11 11 0 0 1 388 99 Q 334 93 288 99 T 196 99 T 104 99 T 12 99 A 11 11 0 0 1 1 88 L 1 12 A 11 11 0 0 1 12 1 Z"
                              ]
                            : "M 12 1 L 388 1 A 11 11 0 0 1 399 12 L 399 88 A 11 11 0 0 1 388 99 L 12 99 A 11 11 0 0 1 1 88 L 1 12 A 11 11 0 0 1 12 1 Z"
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: isHoveringMetric ? Infinity : 0,
                          repeatType: "mirror",
                          ease: "easeInOut"
                        }}
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Business Impact
                      </h4>
                      <p className="text-slate-300 text-sm max-w-[250px]">
                        {project.impact}
                      </p>
                    </div>
                    <div className="text-right">
                      <motion.span 
                        className={`text-4xl font-black ${isHoveringMetric ? 'text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]' : 'text-slate-100'}`}
                        animate={{ scale: isHoveringMetric ? 1.1 : 1 }}
                      >
                        {project.impactValue}%
                      </motion.span>
                      <div className="text-[10px] font-mono text-emerald-500/70 uppercase mt-1">
                        {project.impactLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
