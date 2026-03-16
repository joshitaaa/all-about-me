import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../data';

interface ServerBladesProps {
  projects: Project[];
  activeProject: string | null;
  onHoverProject: (id: string | null) => void;
  onClickProject: (id: string) => void;
}

export const ServerBlades: React.FC<ServerBladesProps> = ({
  projects,
  activeProject,
  onHoverProject,
  onClickProject,
}) => {
  return (
    <div className="w-full h-48 bg-zinc-950 border-t border-zinc-800 flex items-end p-4 gap-4 overflow-x-auto custom-scrollbar relative z-30">
      {projects.map((project) => {
        const isActive = activeProject === project.id;
        return (
          <motion.div
            key={project.id}
            layout
            onMouseEnter={() => onHoverProject(project.id)}
            onMouseLeave={() => onHoverProject(null)}
            onClick={() => onClickProject(project.id)}
            className={`relative flex-shrink-0 w-48 h-36 rounded-t-lg border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between p-3 ${
              isActive
                ? 'bg-zinc-800 border-emerald-500 shadow-[0_-5px_20px_rgba(16,185,129,0.2)] h-40'
                : 'bg-zinc-900 border-zinc-700 hover:border-zinc-500 hover:h-38'
            }`}
          >
            {/* Top Handle */}
            <div className="w-full h-2 bg-zinc-950 rounded-full border border-zinc-800 mb-2 flex justify-center items-center">
              <div className="w-8 h-0.5 bg-zinc-700 rounded-full"></div>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <h3 className={`font-mono text-sm uppercase tracking-wider font-bold ${isActive ? 'text-emerald-400' : 'text-zinc-300'}`}>
                {project.name}
              </h3>
              <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase bg-zinc-950/50 px-1 py-0.5 rounded inline-block w-fit">
                {project.tag}
              </p>
            </div>

            {/* Status Indicators */}
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800/50">
              <span className={`text-[9px] font-mono uppercase ${isActive ? 'text-emerald-500' : 'text-zinc-600'}`}>
                {isActive ? 'ACTIVE' : project.status}
              </span>
              <div className="flex gap-1">
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]' : 'bg-zinc-800'}`}></div>
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]' : 'bg-zinc-800'}`}></div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
