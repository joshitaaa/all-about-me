import React, { useEffect, useRef, useState } from 'react';
import { MotionValue, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { Award, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS, CO_CURRICULAR, EDUCATION, EXPERIENCE, Experience as Job } from '../data';
import { useMediaQuery, usePrefersReducedMotion } from '../hooks';
import { SectionHeading } from './SectionHeading';

/** Certifications read "name, issuer"; activities read "role, organisation (years)". */
const ASIDES = [
  { title: 'Education', icon: GraduationCap, items: EDUCATION.map((x) => ({ main: x.title, sub: x.place, when: x.period })) },
  {
    title: 'Certifications',
    icon: Award,
    items: CERTIFICATIONS.map((c) => {
      const [main, sub] = c.split(', ');
      return { main, sub, when: undefined };
    }),
  },
  {
    title: 'Co-curricular',
    icon: Users,
    items: CO_CURRICULAR.map((c) => {
      const [, main = c, sub, when] = c.match(/^([^,]+), (.+) \((.+)\)$/) ?? [];
      return { main, sub, when };
    }),
  },
];

/** Picks out the numbers (120, 6+, 75%, 1,000+) so a skimming reader catches them. */
const boldFigures = (text: string) =>
  text.split(/(\d(?:[\d,.–]*\d)?[+%]?)/).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-pop">{part}</strong> : part));

const SUB = 'Where I have worked, most recent first.';

/** Which entry the reader is on, from how far along the timeline they are. */
function useActiveEntry(progress: MotionValue<number>) {
  const [active, setActive] = useState(0);
  useMotionValueEvent(progress, 'change', (p) => setActive(Math.round(p * (EXPERIENCE.length - 1))));
  return active;
}

/** The ruled line the entries hang from; it inks itself in as you move along. */
const Axis: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const scaleX = useTransform(progress, [0, 1], [0.04, 1]);
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-[5.5rem] h-px bg-ink/25 short:top-14">
      <motion.div style={{ scaleX }} className="h-[3px] origin-left -translate-y-px bg-cobalt" />
    </div>
  );
};

const Entry: React.FC<{ job: Job; active: boolean; className: string }> = ({ job, active, className }) => (
  <li className={`group relative flex-shrink-0 transition-opacity duration-500 hover:opacity-100 ${active ? 'opacity-100' : 'opacity-40'} ${className}`}>
    <p aria-hidden="true" className="h-16 font-accent font-semibold text-6xl short:h-10 short:text-4xl italic leading-none text-pop transition-transform duration-500 group-hover:-translate-y-2">
      {job.period.match(/\d{4}/)?.[0]}
    </p>
    <span
      aria-hidden="true"
      className={`absolute left-0 top-[5.5rem] short:top-14 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border border-cobalt transition-all duration-300 group-hover:scale-150 ${active ? 'bg-cobalt' : 'bg-paper'}`}
    />
    <div className="mt-12 short:mt-8">
      <p className="text-sm font-medium text-muted">{job.period}</p>
      <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight transition-colors group-hover:text-cobalt">{job.org}</h3>
      <p className="mb-4 font-accent font-semibold text-lg italic text-pop short:mb-2 short:text-base">{job.role}</p>
      <ul className="space-y-3 text-base leading-relaxed short:space-y-2 short:text-sm short:leading-normal">
        {job.points.map((p) => (
          <li key={p} className="relative pl-6 before:absolute before:left-0 before:content-['—'] before:transition-colors hover:before:text-cobalt">{boldFigures(p)}</li>
        ))}
      </ul>
    </div>
  </li>
);

/** Laptops and tablets: the section pins, and scrolling down carries the timeline sideways. */
const PinnedTimeline: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const active = useActiveEntry(scrollYProgress);

  useEffect(() => {
    const view = viewRef.current;
    const track = trackRef.current;
    if (!view || !track) return;
    const ro = new ResizeObserver(() => setDistance(Math.max(0, track.offsetWidth - view.clientWidth)));
    ro.observe(view);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} style={{ height: `calc(100vh + ${distance * 1.4}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center px-0 pt-16 short:[&_h2]:text-3xl short:[&_h2+p]:mt-1 short:[&_h2+p]:text-lg short:[&>div>div:first-child]:mb-4">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading title="Journey" sub={`${SUB} Keep scrolling.`} />
          <div ref={viewRef} className="overflow-hidden">
            <motion.div ref={trackRef} style={{ x }} className="relative w-max">
              <Axis progress={scrollYProgress} />
              <ol className="flex gap-16 pr-4">
                {EXPERIENCE.map((job, i) => (
                  <Entry key={job.id} job={job} active={i === active} className="w-[min(44rem,72vw)]" />
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Phones, very short windows and reduced motion: the same timeline, swiped sideways by hand. */
const SwipeTimeline: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: scrollRef });
  const active = useActiveEntry(scrollXProgress);

  return (
    <div className="mx-auto max-w-6xl pt-24">
      <SectionHeading title="Journey" sub={`${SUB} Swipe sideways.`} />
      <div ref={scrollRef} tabIndex={0} role="region" aria-label="Work experience timeline" className="snap-x snap-mandatory overflow-x-auto pb-6">
        <div className="relative w-max">
          <Axis progress={scrollXProgress} />
          <ol className="flex gap-8 pr-4">
            {EXPERIENCE.map((job, i) => (
              <Entry key={job.id} job={job} active={i === active} className="w-[78vw] max-w-[30rem] snap-start" />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export const Experience: React.FC = () => {
  const roomy = useMediaQuery('(min-width: 768px) and (min-height: 480px)');
  const reduced = usePrefersReducedMotion();

  const pinned = roomy && !reduced;

  return (
    // The pinned view clears the nav itself, so the menu link must land flush with the section's top.
    <section id="journey" className={pinned ? '-scroll-mt-20' : ''}>
      {pinned ? <PinnedTimeline /> : <SwipeTimeline />}

      <div className="mx-auto grid max-w-6xl gap-8 py-16 md:grid-cols-3">
        {ASIDES.map(({ title, icon: Icon, items }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <div className="group h-full border border-ink bg-white transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_var(--color-cobalt)]">
              <div className="flex items-center justify-between border-b border-ink px-5 py-4 transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                <h3 className="font-display text-lg font-extrabold uppercase tracking-tight">{title}</h3>
                <Icon size={22} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              </div>
              <ul className="divide-y divide-ink/15 px-5">
                {items.map((it) => (
                  <li key={it.main + it.sub} className="py-4">
                    <p className="text-base font-semibold leading-snug">{it.main}</p>
                    {it.sub && <p className="mt-1 text-sm leading-snug text-muted">{it.sub}</p>}
                    {it.when && <p className="mt-1 font-accent font-semibold text-base italic text-pop">{it.when}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
