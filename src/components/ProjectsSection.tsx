import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROJECT_GROUPS, Project, ProjectGroup, inGroup } from '../data';
import { useMediaQuery } from '../hooks';
import { ProjectDetail, skillName } from './ProjectDetail';
import { ProjectPlate } from './ProjectPlate';
import { SectionHeading } from './SectionHeading';

type View = 'Wall' | 'Index';

/** The caption's label already names the unit, so "+ users" shortens to "+". */
const impactLine = (p: Project) => (p.impactValue ? `${p.impactValue}${p.impactUnit.split(' ')[0]} ${p.impactLabel.toLowerCase()}` : p.impactLabel);

interface ProjectEntryProps {
  project: Project;
  number: number;
  expanded: boolean;
  onToggle: () => void;
  onStep: (direction: 1 | -1) => void;
}

/** Makes a closed entry behave as one button; once open it holds its own controls. */
const openProps = (expanded: boolean, name: string, onToggle: () => void) =>
  expanded
    ? {}
    : {
        onClick: onToggle,
        onKeyDown: (e: React.KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle()),
        tabIndex: 0,
        role: 'button',
        'aria-label': `Open ${name}`,
      };

/** Right-hand column hangs lower, like works on a gallery wall. */
const ProjectWork: React.FC<ProjectEntryProps & { lowered: boolean; dimmed: boolean }> = ({ project, number, lowered, dimmed, expanded, onToggle, onStep }) => {
  const plateRef = useRef<HTMLDivElement>(null);
  const seen = useInView(plateRef, { once: true, amount: 0.4 });

  return (
    <article
      id={project.id}
      className={`w-full scroll-mt-24 transition-[opacity,background-color,padding] duration-500 ${
        expanded ? 'border-2 border-ink bg-plate p-6 shadow-[8px_8px_0_0_var(--color-ink,#111)] md:p-10 lg:col-span-2' : `${lowered ? 'lg:mt-24' : ''} ${dimmed ? 'opacity-40 hover:opacity-100' : ''}`
      }`}
    >
      <motion.div initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
        <div {...openProps(expanded, project.name, onToggle)} className={`group relative outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-4 ${expanded ? 'lg:grid lg:grid-cols-5 lg:items-center lg:gap-12' : 'cursor-pointer'}`}>
          <div ref={plateRef} className={`relative aspect-[3/2] w-full overflow-hidden border bg-plate transition-colors duration-500 ${expanded ? 'border-ink/20 lg:col-span-2' : 'border-transparent group-hover:border-cobalt'}`}>
            <ProjectPlate project={project} className={`h-full w-full transition-transform duration-700 ${expanded ? '' : 'group-hover:scale-110'} ${seen ? 'plate-drawn' : 'opacity-0'}`} />
            {!expanded && (
              <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-ink px-5 py-3 text-sm text-paper transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                View project <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            )}
          </div>

          <div className={expanded ? 'lg:col-span-3' : ''}>
          <p className="mt-4 text-sm text-muted lg:mt-0">No. {number}</p>
          <h3 className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight transition-colors group-hover:text-cobalt">
            <span className="bg-gradient-to-r from-cobalt to-cobalt bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {project.name}
            </span>
          </h3>
          <p className="mt-2 max-w-xl text-base leading-relaxed">{project.short}</p>
          <p className="mt-3 text-sm text-muted">{project.stack.map(skillName).join(', ')}</p>
          <p className="mt-1 font-accent font-semibold text-lg italic text-pop">{impactLine(project)}</p>
          {!expanded && <p className="mt-3 text-sm underline underline-offset-4 lg:hidden">View project</p>}
          </div>
        </div>

        <AnimatePresence initial={false}>{expanded && <ProjectDetail project={project} onClose={onToggle} onStep={onStep} />}</AnimatePresence>
      </motion.div>
    </article>
  );
};

/** The same projects as a catalogue list, with each drawing following the pointer. */
const ProjectIndex: React.FC<{ projects: Project[]; entry: (p: Project) => Omit<ProjectEntryProps, 'project'> }> = ({ projects, entry }) => {
  const [hovered, setHovered] = useState<Project | null>(null);
  const anyOpen = projects.some((p) => entry(p).expanded);
  const canHover = useMediaQuery('(hover: hover) and (min-width: 1024px)');
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });

  return (
    <ul
      className="border-b border-ink"
      onPointerMove={(e) => {
        x.set(e.clientX + 28);
        y.set(e.clientY - 90);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      {projects.map((p) => {
        const { number, expanded, onToggle, onStep } = entry(p);
        return (
          <li key={p.id} id={p.id} className={`scroll-mt-24 border-t border-ink transition-[opacity,background-color] duration-500 ${expanded ? 'bg-plate' : anyOpen ? 'opacity-40 hover:opacity-100' : ''}`}>
            <div
              {...openProps(expanded, p.name, onToggle)}
              onPointerEnter={() => setHovered(p)}
              onPointerLeave={() => setHovered(null)}
              className={`group grid grid-cols-[3rem_1fr_auto] items-center gap-4 px-2 py-6 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-cobalt md:grid-cols-[4rem_1fr_16rem_auto] ${
                expanded ? '' : 'cursor-pointer hover:bg-ink hover:text-paper'
              }`}
            >
              <span className="font-accent font-semibold text-2xl italic">{number}</span>
              <span className="font-display text-xl font-extrabold uppercase leading-tight tracking-tight transition-transform duration-300 group-hover:translate-x-3 md:text-3xl">{p.name}</span>
              <span className="hidden text-sm md:block">
                {p.stack.map(skillName).join(', ')}
                <br />
                {impactLine(p)}
              </span>
              <ArrowRight size={20} className={`transition-transform duration-300 ${expanded ? 'rotate-90' : '-rotate-45 group-hover:rotate-0'}`} />
            </div>
            <AnimatePresence initial={false}>{expanded && <ProjectDetail project={p} onClose={onToggle} onStep={onStep} />}</AnimatePresence>
          </li>
        );
      })}

      {canHover && (
        <AnimatePresence>
          {hovered && !entry(hovered).expanded && (
            <motion.li
              aria-hidden="true"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="pointer-events-none fixed left-0 top-0 z-40 aspect-[3/2] w-72 border border-cobalt bg-plate"
            >
              <ProjectPlate key={hovered.id} project={hovered} className="plate-drawn h-full w-full" />
            </motion.li>
          )}
        </AnimatePresence>
      )}
    </ul>
  );
};

export const ProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [group, setGroup] = useState<ProjectGroup>('All');
  const [view, setView] = useState<View>('Wall');
  const shown = projects.filter((p) => inGroup(p.categories, group));

  // Opening or stepping moves things around, so bring the open project back to the top.
  useEffect(() => {
    if (!expandedId) return;
    const t = setTimeout(() => document.getElementById(expandedId)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 400);
    return () => clearTimeout(t);
  }, [expandedId]);

  const entry = (p: Project) => ({
    number: projects.indexOf(p) + 1,
    expanded: expandedId === p.id,
    onToggle: () => setExpandedId((open) => (open === p.id ? null : p.id)),
    onStep: (direction: 1 | -1) => setExpandedId(shown[(shown.indexOf(p) + direction + shown.length) % shown.length].id),
  });

  const tab = (on: boolean) => `cursor-pointer border-b-2 pb-1 text-sm transition-colors ${on ? 'border-cobalt text-cobalt' : 'border-transparent text-muted hover:text-ink'}`;

  return (
    <section className="mx-auto max-w-6xl py-24" id="projects">
      <SectionHeading title="Works" sub="Things I have built, from backends that take a stampede to models that learn to see. Open one for the details." />

      <div className="mb-10 flex flex-wrap justify-between gap-4 border-t border-ink pt-4">
        <div className="flex flex-wrap gap-x-8 gap-y-3" role="tablist" aria-label="Filter projects">
          {PROJECT_GROUPS.map((g) => (
            <button key={g} role="tab" aria-selected={group === g} onClick={() => setGroup(g)} className={tab(group === g)}>
              {g}
            </button>
          ))}
        </div>
        <div className="flex gap-6" role="group" aria-label="Choose layout">
          {(['Wall', 'Index'] as const).map((v) => (
            <button key={v} aria-pressed={view === v} onClick={() => setView(v)} className={tab(view === v)}>
              {v} view
            </button>
          ))}
        </div>
      </div>

      {!shown.length ? (
        <p className="py-12 text-center text-muted">Nothing here yet.</p>
      ) : view === 'Index' ? (
        <ProjectIndex projects={shown} entry={entry} />
      ) : (
        <div className="grid grid-cols-1 items-start gap-x-16 gap-y-16 lg:grid-cols-2">
          {shown.map((p, i) => (
            <ProjectWork key={p.id} project={p} lowered={i % 2 === 1} dimmed={!!expandedId && expandedId !== p.id} {...entry(p)} />
          ))}
        </div>
      )}
    </section>
  );
};
