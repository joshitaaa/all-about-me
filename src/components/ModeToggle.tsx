import React from 'react';
import { motion } from 'motion/react';

interface ModeToggleProps {
  mode: 'hacker' | 'human';
  onToggle: () => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onToggle }) => {
  const isHuman = mode === 'human';

  return (
    <div className={`p-4 rounded-xl border-2 flex flex-col items-center gap-3 transition-colors duration-500 ${isHuman ? 'bg-slate-100 border-slate-300 shadow-sm' : 'bg-zinc-950 border-zinc-800 shadow-[inset_0_5px_15px_rgba(0,0,0,0.8)]'}`}>
      <div className="flex justify-between w-full px-2">
        <span className={`text-[10px] font-bold uppercase tracking-widest ${isHuman ? 'text-slate-400' : 'text-zinc-500'}`}>
          PROTOTYPE
        </span>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${isHuman ? 'text-blue-600' : 'text-zinc-500'}`}>
          PRODUCTION
        </span>
      </div>
      
      <div 
        className={`w-32 h-12 rounded-full p-1 cursor-pointer relative shadow-inner transition-colors duration-500 ${
          isHuman ? 'bg-slate-300 border border-slate-400' : 'bg-zinc-900 border border-zinc-950'
        }`}
        onClick={onToggle}
      >
        <motion.div
          layout
          initial={false}
          animate={{
            x: isHuman ? 80 : 0,
            backgroundColor: isHuman ? '#2563eb' : '#10b981',
            boxShadow: isHuman ? '0 2px 10px rgba(37,99,235,0.5)' : '0 0 15px rgba(16,185,129,0.8)'
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="w-10 h-10 rounded-full flex items-center justify-center"
        >
          <div className="w-6 h-1 rounded-full bg-white/50 mix-blend-overlay"></div>
        </motion.div>
      </div>
      
      <div className={`text-[9px] font-mono uppercase tracking-widest ${isHuman ? 'text-slate-500' : 'text-zinc-600'}`}>
        [ SYSTEM MODE SELECT ]
      </div>
    </div>
  );
};
