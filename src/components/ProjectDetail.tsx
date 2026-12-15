import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, FileText, Github, Play, Presentation, X } from 'lucide-react';
import { PROFILE, Project, ProjectMedia, SKILLS } from '../data';
import { Logo } from './Logo';

/** Used by a project but not listed in the toolkit. */
const EXTRA_NAMES: Record<string, string> = { redis: 'Redis' };
export const skillName = (id: string) => SKILLS.find((s) => s.id === id)?.name ?? EXTRA_NAMES[id] ?? id;

const mediaLabel = (m: ProjectMedia, i: number) => m.title ?? `${m.type} ${i + 1}`;

const MediaViewer: React.FC<{ item: ProjectMedia }> = ({ item }) => {
  const frame = 'h-full w-full bg-white';
  switch (item.type) {
    case 'image':
      return <img src={item.src} alt={item.title ?? ''} className="h-full w-full object-contain" />;
    case 'video':
      return <video src={item.src} controls preload="metadata" className="h-full w-full bg-black" />;
    case 'pdf':
      return <iframe src={item.src} title={item.title ?? 'PDF'} className={frame} />;
    case 'embed':
      return <iframe src={item.src} title={item.title ?? 'Embedded content'} allowFullScreen className={frame} />;
  }
};

const MediaThumb: React.FC<{ item: ProjectMedia }> = ({ item }) => {
  if (item.poster || item.type === 'image') {
    return <img src={item.poster ?? item.src} alt="" className="h-full w-full object-cover" />;
  }
  const Icon = item.type === 'video' ? Play : item.type === 'pdf' ? FileText : Presentation;
  return (
    <span className="flex h-full w-full items-center justify-center bg-plate text-muted">
      <Icon size={22} />
    </span>
  );
};

const MediaGallery: React.FC<{ items: ProjectMedia[] }> = ({ items }) => {
  const [index, setIndex] = useState(0);
  const current = items[index];

  return (
    <div>
      <h4 className="mb-3 font-accent font-semibold text-xl italic text-pop">Gallery</h4>
      <div className="aspect-video w-full bg-plate p-2">
        <MediaViewer key={current.src} item={current} />
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {items.map((m, i) => (
            <button
              key={m.src}
              onClick={() => setIndex(i)}
              aria-label={`Show ${mediaLabel(m, i)}`}
              aria-current={i === index}
              className={`h-16 w-24 flex-shrink-0 overflow-hidden border-2 transition-all ${
                i === index ? 'border-cobalt' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <MediaThumb item={m} />
            </button>
          ))}
        </div>
      )}
      <p className="mt-3 text-sm text-muted">
        {mediaLabel(current, index)}
        {(current.type === 'pdf' || current.type === 'video') && (
          <>
            {' · '}
            <a href={current.src} target="_blank" rel="noreferrer" className="text-cobalt underline underline-offset-4">
              open in new tab
            </a>
          </>
        )}
      </p>
    </div>
  );
};

const NODE_H = 34;
const nodeWidth = (label: string) => Math.max(46, label.length * 7.2 + 22);

/** The project's architecture as a line diagram, with dashes running along the connections. */
const FlowDiagram: React.FC<{ project: Project }> = ({ project }) => {
  const nodes = project.art.nodes.map((n) => ({ ...n, w: nodeWidth(n.label) }));
  return (
    <svg viewBox="0 10 390 170" className="w-full" role="img" aria-label={project.hackerDesc}>
      {project.art.edges.map(([a, b]) => {
        const from = nodes[a];
        const to = nodes[b];
        const sideways = to.x >= from.x + from.w + 10;
        const x1 = sideways ? from.x + from.w : from.x + from.w / 2;
        const y1 = sideways ? from.y + NODE_H / 2 : from.y + NODE_H;
        const x2 = sideways ? to.x : to.x + to.w / 2;
        const y2 = sideways ? to.y + NODE_H / 2 : to.y;
        const d = sideways
          ? `M${x1} ${y1} C${x1 + 30} ${y1} ${x2 - 30} ${y2} ${x2} ${y2}`
          : `M${x1} ${y1} C${x1} ${y1 + 30} ${x2} ${y2 - 30} ${x2} ${y2}`;
        return <path key={`${a}-${b}`} d={d} className="art-flow fill-none stroke-cobalt" strokeWidth="1.2" />;
      })}
      {nodes.map((n) => (
        <g key={n.label} className="group/node">
          <rect x={n.x} y={n.y} width={n.w} height={NODE_H} className="fill-paper stroke-ink transition-colors group-hover/node:fill-cobalt" />
          <text x={n.x + n.w / 2} y={n.y + NODE_H / 2 + 4} textAnchor="middle" fontSize="11" className="fill-ink font-body transition-colors group-hover/node:fill-paper">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

type Tab = 'Overview' | 'How it works' | 'Gallery';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  /** Step to the previous (-1) or next (+1) project. */
  onStep: (direction: 1 | -1) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose, onStep }) => {
  const [tab, setTab] = useState<Tab>('Overview');
  const tabs: Tab[] = ['Overview', 'How it works', ...(project.media?.length ? (['Gallery'] as const) : [])];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const step = 'flex items-center gap-2 text-sm hover:text-cobalt';

  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      onClick={(e) => e.stopPropagation()}
      className="cursor-auto overflow-hidden"
    >
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink py-3">
        <div role="tablist" aria-label={`${project.name} details`} className="flex flex-wrap gap-6">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`border-b-2 pb-0.5 text-sm ${tab === t ? 'border-cobalt text-cobalt' : 'border-transparent hover:text-cobalt'}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => onStep(-1)} className={step}><ArrowLeft size={14} /> Previous</button>
          <button onClick={() => onStep(1)} className={step}>Next <ArrowRight size={14} /></button>
          <button onClick={onClose} aria-label={`Close ${project.name}`} className={step}><X size={14} /> Close</button>
        </div>
      </div>

      <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="py-8">
        {tab === 'Overview' && (
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-8 font-accent font-semibold text-xl leading-snug">{project.humanDesc}</p>
              <a
                href={project.repo ?? PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-ink px-8 py-4 text-sm text-paper transition-colors hover:bg-cobalt"
              >
                <Github size={18} /> {project.repo ? (project.repoLabel ?? 'View source code') : 'See more on GitHub'}
              </a>
            </div>
            <div>
              <h4 className="mb-2 font-accent font-semibold text-xl italic text-pop">Outcome</h4>
              <p className="mb-8 text-base leading-relaxed">{project.impact}</p>
              <h4 className="mb-3 font-accent font-semibold text-xl italic text-pop">Materials</h4>
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                {project.stack.map((id) => (
                  <li key={id} className="flex items-center gap-2">
                    <Logo id={id} size={18} mono /> {skillName(id)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {tab === 'How it works' && (
          <div className="mx-auto max-w-3xl">
            <FlowDiagram project={project} />
            <p className="mt-6 text-base leading-relaxed">{project.hackerDesc}</p>
          </div>
        )}
        {tab === 'Gallery' && project.media && (
          <div className="mx-auto max-w-3xl">
            <MediaGallery items={project.media} />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
