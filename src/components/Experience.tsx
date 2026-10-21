import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS, CO_CURRICULAR, EDUCATION, EXPERIENCE } from '../data';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => (
  <section id="journey" className="mx-auto max-w-7xl py-24">
    <SectionHeading title="Journey" sub="Where I have worked and studied so far." />

    <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr]">
      <ol className="relative">
        <span aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-0.5 bg-gradient-to-b from-vibrant-blue via-vibrant-purple to-vibrant-pink/30" />
        {EXPERIENCE.map((e, i) => (
          <motion.li
            key={e.id}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative pb-10 pl-14 last:pb-0"
          >
            <span aria-hidden="true" className="absolute left-[9px] top-6 h-5 w-5 rounded-full border-4 border-white bg-vibrant-purple shadow-[0_0_0_3px_rgba(139,92,246,.25)]" />
            <div className="glass-panel rounded-3xl border-white/60 p-6">
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-xl font-bold text-slate-900">{e.org}</h3>
                <span className="text-xs font-bold uppercase tracking-widest text-vibrant-purple">{e.period}</span>
              </div>
              <p className="mb-3 text-sm font-semibold text-slate-600">{e.role}</p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-500 marker:text-vibrant-purple">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="space-y-6">
        {[
          { icon: GraduationCap, title: 'Education', items: EDUCATION.map((x) => ({ main: x.title, sub: `${x.place} · ${x.period}` })) },
          { icon: Award, title: 'Certifications', items: CERTIFICATIONS.map((c) => ({ main: c, sub: undefined })) },
          { icon: Users, title: 'Co-curricular', items: CO_CURRICULAR.map((c) => ({ main: c, sub: undefined })) },
        ].map(({ icon: Icon, title, items }) => (
          <div key={title} className="glass-panel rounded-3xl border-white/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-vibrant-purple">
              <Icon size={16} /> {title}
            </h3>
            <ul className="space-y-3">
              {items.map((it) => (
                <li key={it.main}>
                  <p className="text-sm font-semibold leading-snug text-slate-800">{it.main}</p>
                  {it.sub && <p className="mt-0.5 text-xs text-slate-500">{it.sub}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
