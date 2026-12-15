import React from 'react';

interface SectionHeadingProps {
  title: React.ReactNode;
  sub?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, sub }) => (
  <div className="mb-10">
    <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight md:text-5xl">{title}</h2>
    {sub && <p className="mt-3 max-w-2xl font-accent font-semibold text-xl italic text-pop">{sub}</p>}
  </div>
);
