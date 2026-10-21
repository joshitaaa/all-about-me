import React from 'react';

interface SectionHeadingProps {
  title: React.ReactNode;
  sub?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, sub }) => (
  <div className="mb-14">
    <h2 className="mb-4 text-4xl font-serif text-slate-900 md:text-5xl">{title}</h2>
    <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink" />
    {sub && <p className="mt-6 max-w-2xl text-lg text-slate-500">{sub}</p>}
  </div>
);
