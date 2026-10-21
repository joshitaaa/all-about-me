import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, Github, X } from 'lucide-react';
import { PROFILE, Project, SKILLS } from '../data';
import { Logo } from './Logo';
import { ProjectArt } from './ProjectArt';

const skillName = (id: string) => SKILLS.find((s) => s.id === id)?.name ?? id;

const ProjectCard: React.FC<{ project: Project; onExpand: () => void }> = ({ project, onExpand }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [6, -6]);
  const rotateY = useTransform(x, [-150, 150], [-6, 6]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - (r.left + r.width / 2));
    y.set(e.clientY - (r.top + r.height / 2));
  };

  return (
    <motion.article
      ref={cardRef}
      layoutId={`project-${project.id}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={onExpand}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onExpand())}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.name}`}
      className="group relative flex w-full cursor-pointer flex-col rounded-[36px] bg-[#F0F4F8] p-5 shadow-[10px_10px_20px_#d1d9e6,-10px_-10px_20px_#ffffff] outline-none transition-shadow duration-300 hover:shadow-[15px_15px_30px_#d1d9e6,-15px_-15px_30px_#ffffff] focus-visible:ring-2 focus-visible:ring-vibrant-purple"
    >
      <div className="relative mb-5 h-64 w-full overflow-hidden rounded-[26px]">
        <ProjectArt project={project} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute left-5 top-4 rounded-full border border-white/30 bg-white/20 px-3 py-1 text-[11px] font-bold tracking-wider text-white backdrop-blur-md">
          {project.status}
        </span>
        <div className="absolute bottom-4 left-5 right-5">
          <h3 className="text-xl font-bold text-white">{project.name}</h3>
          <p className="font-mono text-[11px] font-medium text-white/80">{project.tag}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col rounded-[26px] bg-[#F0F4F8] p-6 shadow-[inset_5px_5px_10px_#d1d9e6,inset_-5px_-5px_10px_#ffffff]">
        <p className="mb-6 text-[15px] leading-relaxed text-slate-600">{project.short}</p>

        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="section-gradient-text text-3xl font-serif font-bold leading-none">
              {project.impactValue}
              <span className="ml-0.5 text-lg">{project.impactUnit}</span>
            </div>
            <div className="mt-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">{project.impactLabel}</div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {project.stack.map((id) => (
                <span
                  key={id}
                  title={skillName(id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white bg-white shadow-sm"
                >
                  <Logo id={id} size={20} />
                </span>
              ))}
            </div>
            <span className="ml-2 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#F0F4F8] shadow-[5px_5px_10px_#d1d9e6,-5px_-5px_10px_#ffffff] transition-all group-hover:shadow-[inset_5px_5px_10px_#d1d9e6,inset_-5px_-5px_10px_#ffffff]">
              <ArrowRight className="h-5 w-5 -rotate-45 text-slate-600" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-900/25 p-4 backdrop-blur-md md:items-center md:p-10"
    >
      <motion.div
        layoutId={`project-${project.id}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        className="glass-panel relative z-10 w-full max-w-5xl overflow-hidden rounded-[2.5rem] border-white/60 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="glass-panel absolute right-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border-white/60 transition-all hover:bg-white/80"
        >
          <X size={22} className="text-slate-800" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative p-8 md:p-14">
            <span className="mb-6 inline-block rounded-full border border-vibrant-purple/20 bg-vibrant-purple/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-vibrant-purple">
              {project.tag}
            </span>
            <h2 className="mb-6 text-4xl font-serif font-bold leading-tight text-slate-900 md:text-6xl">{project.name}</h2>
            <p className="mb-10 text-lg font-medium leading-relaxed text-slate-600">{project.humanDesc}</p>

            <div className="glass-panel mb-8 rounded-3xl border-white/60 p-6">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Core Impact</h4>
              <div className="flex items-center gap-6">
                <div className="section-gradient-text text-5xl font-serif">
                  {project.impactValue}
                  <span className="text-2xl">{project.impactUnit}</span>
                </div>
                <div className="text-sm font-bold uppercase leading-tight tracking-widest text-slate-600">{project.impactLabel}</div>
              </div>
            </div>

            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Tech Stack</h4>
            <div className="flex flex-wrap gap-3">
              {project.stack.map((id) => (
                <span key={id} className="glass-panel flex items-center gap-2 rounded-xl border-white/60 px-3 py-2 text-xs font-bold uppercase tracking-widest text-slate-700 shadow-sm">
                  <Logo id={id} size={16} /> {skillName(id)}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center border-l border-white/40 bg-white/30 p-8 backdrop-blur-md md:p-14">
            <div className="mb-8 h-48 overflow-hidden rounded-3xl">
              <ProjectArt project={project} className="h-full w-full" />
            </div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-slate-500">Architectural Logic</h4>
            <div className="sunk-card rounded-3xl p-6 font-mono text-sm leading-relaxed text-slate-700">{project.hackerDesc}</div>
            <a
              href={project.repo ?? PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="liquid-btn mt-10 flex w-full items-center justify-center gap-3 rounded-2xl py-4 text-lg font-bold"
            >
              <Github size={20} /> {project.repo ? 'View Source Code' : 'See more on GitHub'}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expanded = projects.find((p) => p.id === expandedId);

  return (
    <section className="mx-auto max-w-7xl py-24" id="projects">
      <div className="mb-14">
        <h2 className="mb-4 text-4xl font-serif text-slate-900 md:text-5xl">Projects</h2>
        <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink" />
        <p className="mt-6 max-w-2xl text-lg text-slate-500">Things I have built, from backends that take a stampede to models that learn to see. Open one for the details.</p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onExpand={() => setExpandedId(p.id)} />
        ))}
      </div>

      <AnimatePresence>{expanded && <ProjectModal project={expanded} onClose={() => setExpandedId(null)} />}</AnimatePresence>
    </section>
  );
};
