import React, { useId } from 'react';
import { Project } from '../data';

const nodeWidth = (label: string) => Math.max(46, label.length * 7.2 + 22);
const NODE_H = 34;

/** Cover image for a project: a stylised version of its architecture on a gradient. */
export const ProjectArt: React.FC<{ project: Project; className?: string }> = ({ project, className }) => {
  const uid = useId();
  const [c1, c2] = project.art.colors;

  if (project.image) {
    return <img src={project.image} alt={`${project.name} screenshot`} className={`object-cover ${className ?? ''}`} />;
  }

  const nodes = project.art.nodes.map((n) => ({ ...n, w: nodeWidth(n.label), y: n.y + 20 }));

  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
        <pattern id={`${uid}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#fff" opacity=".25" />
        </pattern>
      </defs>
      <rect width="400" height="220" fill={`url(#${uid}-bg)`} />
      <rect width="400" height="220" fill={`url(#${uid}-dots)`} />
      <circle cx="350" cy="30" r="70" fill="#fff" opacity=".12" />

      {/* Shrunk and lifted so the nodes clear the title overlaid on the card's bottom edge. */}
      <g transform="translate(22 -6) scale(.9)">
      {project.art.edges.map(([a, b], i) => {
        const s = nodes[a];
        const t = nodes[b];
        const sideways = t.x >= s.x + s.w + 10;
        const x1 = sideways ? s.x + s.w : s.x + s.w / 2;
        const y1 = sideways ? s.y + NODE_H / 2 : s.y + NODE_H;
        const x2 = sideways ? t.x : t.x + t.w / 2;
        const y2 = sideways ? t.y + NODE_H / 2 : t.y;
        const d = sideways
          ? `M${x1} ${y1} C${x1 + 30} ${y1}, ${x2 - 30} ${y2}, ${x2} ${y2}`
          : `M${x1} ${y1} C${x1} ${y1 + 30}, ${x2} ${y2 - 30}, ${x2} ${y2}`;
        return <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" className="art-flow" />;
      })}

      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={n.w} height={NODE_H} rx="10" fill="#fff" fillOpacity=".2" stroke="#fff" strokeOpacity=".75" />
          <text x={n.x + n.w / 2} y={n.y + NODE_H / 2 + 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {n.label}
          </text>
        </g>
      ))}
      </g>
    </svg>
  );
};
