import React from 'react';
import { Project } from '../data';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** One line drawing per project, on a 300x200 grid. */
const DRAWINGS: Record<string, React.ReactNode> = {
  // Retrieval: rings closing in on an answer.
  'proj-ai-helper': range(9).map((k) => <circle key={k} cx="150" cy="100" r={12 + k * 11} />),
  // Queue: a crowd funnelled into one line.
  'proj-ticketing': range(22).map((k) => <path key={k} d={`M0 ${8 + k * 9} C100 ${8 + k * 9} 130 100 300 100`} />),
  // Cloud: a fleet of instances of varying size.
  'proj-cloud-arch': range(35).map((i) => {
    const r = Math.floor(i / 7);
    const c = i % 7;
    return <rect key={i} x={30 + c * 36} y={22 + r * 34} width={10 + ((r + c) % 4) * 6} height="22" />;
  }),
  // Anomaly: a regular wave with one stray spike.
  'proj-movie-review': range(14).map((k) => <path key={k} d={`M0 ${20 + k * 12} Q75 ${k === 7 ? 0 : 20 + k * 12 - 14} 150 ${20 + k * 12} T300 ${20 + k * 12}`} />),
  // Risk: bands that deepen toward one corner.
  'proj-maritime-risk': range(12).map((k) => <path key={k} d={`M0 ${190 - k * 6} Q150 ${150 - k * 14} 300 ${30 + k * 10}`} />),
  // Price: points climbing along a trend line.
  'proj-car-price': range(30).map((k) => <circle key={k} cx={15 + k * 9.5} cy={170 - k * 4.4 - ((k * 37) % 23)} r="3" />),
};

/** Numbers each stroke so the CSS can draw them one after another. */
const strokes = (nodes: React.ReactNode) =>
  React.Children.map(nodes, (node, i) =>
    React.cloneElement(node as React.ReactElement<React.SVGProps<SVGElement>>, {
      pathLength: 1,
      className: 'plate-line',
      style: { ['--i' as string]: i },
    }),
  );

/** Artwork for a project: its screenshot if it has one, otherwise a line drawing. */
export const ProjectPlate: React.FC<{ project: Project; className?: string }> = ({ project, className }) =>
  project.image ? (
    <img src={project.image} alt={`${project.name} screenshot`} className={`object-contain p-3 ${className ?? ''}`} />
  ) : (
    <svg viewBox="0 0 300 200" className={`fill-none stroke-cobalt ${className ?? ''}`} strokeWidth="0.8" aria-hidden="true">
      {strokes(DRAWINGS[project.id] ?? DRAWINGS['proj-ai-helper'])}
    </svg>
  );
