import React from 'react';
import { SKILLS, SKILL_CATEGORIES } from '../data';
import { Logo } from './Logo';
import { SKILL_ICONS } from '../skillIcons';
import { SectionHeading } from './SectionHeading';

/** Skills as a type-specimen sheet: one ruled row per category, one-colour logos. */
export const Toolkit: React.FC = () => (
  <section id="skills" className="mx-auto max-w-6xl py-24">
    <SectionHeading title="Toolkit" />
    {SKILL_CATEGORIES.map((cat) => (
      <div key={cat} className="grid border-t border-ink last:border-b md:grid-cols-[200px_1fr]">
        <h3 className="py-4 font-accent font-semibold text-xl italic text-pop">{cat}</h3>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))]">
          {SKILLS.filter((s) => s.category === cat).map((s) => (
            <li key={s.id} className="group flex flex-col items-center gap-3 border-l border-ink/20 px-1 py-5 text-center text-sm transition-colors hover:bg-plate">
              <span
                className="transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-125 group-hover:text-[var(--brand)]"
                style={{ ['--brand' as string]: SKILL_ICONS[s.id]?.hex }}
              >
                <Logo id={s.id} size={28} mono />
              </span>
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </section>
);
