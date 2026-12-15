import React from 'react';
import { motion } from 'motion/react';
import { PROFILE, Project } from '../data';
import { Theme } from '../types';
import { useActiveSection, useTypewriter } from '../hooks';
import { AvatarStage } from './Avatar';
import { BrandLogo } from './BrandLogo';
import { ContactSection } from './ContactSection';
import { Experience } from './Experience';
import { ProjectsSection } from './ProjectsSection';
import { Toolkit } from './Toolkit';
import { ThemeToggle } from './ThemeToggle';

interface HumanModeProps {
  projects: Project[];
  theme: Theme;
  onToggleTheme: () => void;
  switching: boolean;
}

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Works' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV.map((n) => n.id);

const HERO_LINES = ["Hi, I'm Joshita!", 'Software Engineer & AI Enthusiast.'];
const GREETING_PREFIX = "Hi, I'm ".length;

const Caret: React.FC = () => (
  <motion.span
    aria-hidden="true"
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
    className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.05em] bg-cobalt align-baseline"
  />
);

const Hero: React.FC = () => {
  const { typed, activeLine, done } = useTypewriter(HERO_LINES, { speed: 45, startDelay: 200, linePause: 200 });
  const [greet, role] = typed;

  return (
    <section id="home" className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-10 pb-12 pt-28 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h1>
          <span className="sr-only">{HERO_LINES.join(' ')}</span>
          <span aria-hidden="true">
            <span className="block min-h-[1.9em] font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              {greet.slice(0, GREETING_PREFIX)}
              <br />
              {greet.slice(GREETING_PREFIX)}
              {!done && activeLine === 0 && <Caret />}
            </span>
            <span className="mt-4 block min-h-[2.4em] font-accent font-semibold text-2xl italic leading-[1.2] text-pop md:text-4xl">
              {role}
              {!done && activeLine === 1 && <Caret />}
            </span>
          </span>
        </h1>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
          <p className="mb-8 mt-6 max-w-xl text-base leading-relaxed md:text-lg">
            I am a dual-degree student at SMU specializing in AI, Cyber Physical Systems, and Fintech. I build scalable backends, deploy cloud architectures, and train generative AI models.
          </p>
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4 text-base font-medium">
            <a className="border-b-2 border-cobalt pb-1 transition-colors hover:text-cobalt" href="#projects">See the works</a>
            <a className="border-b-2 border-cobalt pb-1 transition-colors hover:text-cobalt" href={PROFILE.resume} download="Joshita_Krishna_Resume.pdf">Résumé</a>
            <span className="text-muted">Available Jan 2027 onwards</span>
          </div>
        </motion.div>
      </div>

      {/* The avatar walks in while the headline types */}
      <div className="flex items-end justify-center">
        <AvatarStage />
      </div>
    </section>
  );
};

export const HumanMode: React.FC<HumanModeProps> = ({ projects, theme, onToggleTheme, switching }) => {
  const active = useActiveSection(NAV_IDS);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-paper font-body text-ink selection:bg-cobalt/20">
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-ink bg-paper px-6 py-3 md:px-12">
        <a href="#home" aria-label="Joshita, home" className="transition-transform hover:scale-105">
          <BrandLogo size={38} />
        </a>

        <div className="hidden gap-8 text-sm lowercase md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`border-b-2 pb-0.5 transition-colors hover:text-cobalt ${active === n.id ? 'border-cobalt text-cobalt' : 'border-transparent'}`}
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} disabled={switching} />
          <a href={PROFILE.resume} download="Joshita_Krishna_Resume.pdf" className="hidden text-sm lowercase underline underline-offset-4 hover:text-cobalt md:block">
            résumé
          </a>
        </div>
      </nav>

      <main className="px-6 md:px-12">
        <Hero />
        <ProjectsSection projects={projects} />
        <Toolkit />
        <Experience />
        <ContactSection />
      </main>

      <footer className="px-6 pb-12 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-ink pt-8 md:flex-row">
          <div className="text-center md:text-left">
            <BrandLogo size={30} />
            <p className="mt-2 text-xs text-muted">© 2026 Joshita Krishna. Psst: try the dark mode button.</p>
          </div>
          <div className="flex gap-8 text-sm lowercase">
            <a className="underline underline-offset-4 hover:text-cobalt" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="underline underline-offset-4 hover:text-cobalt" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
