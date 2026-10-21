import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { PROFILE, Project } from '../data';
import { Theme } from '../types';
import { useActiveSection, useTypewriter } from '../hooks';
import { AvatarStage } from './Avatar';
import { BrandLogo } from './BrandLogo';
import { ContactSection } from './ContactSection';
import { Experience } from './Experience';
import { ProjectsSection } from './ProjectsSection';
import { HoloSkills } from './HoloSkills';
import { ThemeToggle } from './ThemeToggle';

interface HumanModeProps {
  projects: Project[];
  theme: Theme;
  onToggleTheme: () => void;
  switching: boolean;
}

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV.map((n) => n.id);

const HERO_LINES = ["Hi, I'm Joshita!", 'Software Engineer & AI Enthusiast.'];
const GREETING_PREFIX = "Hi, I'm ".length;

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHovering(!!(e.target as HTMLElement).closest('a, button, .cursor-pointer'));
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-8 w-8 rounded-full border-2 border-vibrant-purple mix-blend-difference md:block"
      animate={{
        x: pos.x - 16,
        y: pos.y - 16,
        scale: hovering ? 1.5 : 1,
        backgroundColor: hovering ? 'rgba(139, 92, 246, 0.2)' : 'rgba(0,0,0,0)',
      }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
    />
  );
};

const Caret: React.FC = () => (
  <motion.span
    aria-hidden="true"
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
    className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] rounded-sm bg-vibrant-purple align-baseline"
  />
);

const Hero: React.FC = () => {
  const { typed, activeLine, done } = useTypewriter(HERO_LINES, { speed: 45, startDelay: 200, linePause: 200 });
  const [greet, role] = typed;

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-x-clip pb-12 pt-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: typewriter */}
        <div className="relative z-10">
          <h1 className="min-h-[2.4em] text-5xl font-serif leading-[1.1] text-slate-900 md:text-7xl">
            <span className="sr-only">{HERO_LINES.join(' ')}</span>
            <span aria-hidden="true">
              <span className="block">
                {greet.slice(0, GREETING_PREFIX)}
                <span className="section-gradient-text">{greet.slice(GREETING_PREFIX)}</span>
                {!done && activeLine === 0 && <Caret />}
              </span>
              <span className="mt-4 block min-h-[1.2em] text-3xl text-slate-700 md:text-5xl">
                {role}
                {!done && activeLine === 1 && <Caret />}
              </span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8"
          >
            <p className="mb-10 max-w-xl text-lg font-medium leading-relaxed text-slate-600 md:text-xl">
              I am a dual-degree student at SMU specializing in AI, Cyber Physical Systems, and Fintech. I build scalable backends, deploy cloud architectures, and train generative AI models.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a className="liquid-btn flex items-center gap-2 rounded-2xl px-8 py-4 text-lg font-bold transition hover:scale-105" href="#projects">
                Explore Works <ArrowRight size={20} />
              </a>
              <a
                className="glass-panel flex items-center gap-2 rounded-2xl border-white/60 px-6 py-4 text-lg font-bold text-slate-700 transition hover:text-vibrant-purple"
                href={PROFILE.resume}
                download="Joshita_Krishna_Resume.pdf"
              >
                <Download size={20} /> Resume
              </a>
              <div className="glass-panel flex items-center gap-3 rounded-2xl border-white/60 px-5 py-4">
                <span className="h-3 w-3 animate-pulse rounded-full bg-vibrant-pink shadow-[0_0_10px_rgba(236,72,153,0.6)]" />
                <span className="text-sm font-bold text-slate-700">Available Jan 2027 onwards</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: the avatar walks in while the headline types */}
        <div className="relative flex items-end justify-center">
          <div className="absolute bottom-6 h-72 w-72 rounded-full bg-gradient-to-br from-vibrant-purple/30 to-vibrant-pink/30 blur-3xl sm:h-96 sm:w-96" aria-hidden="true" />
          <AvatarStage />
        </div>
      </div>
    </section>
  );
};

export const HumanMode: React.FC<HumanModeProps> = ({ projects, theme, onToggleTheme, switching }) => {
  const { scrollYProgress } = useScroll();
  const active = useActiveSection(NAV_IDS);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip font-sans selection:bg-vibrant-purple/30 mesh-gradient">
      <CustomCursor />
      <div className="light-leak leak-purple" aria-hidden="true" />
      <div className="light-leak leak-blue" aria-hidden="true" />
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink"
      />

      <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-white/40 bg-white/30 px-6 py-4 backdrop-blur-xl">
        <a href="#home" aria-label="Joshita, home" className="transition-transform hover:scale-105">
          <BrandLogo size={38} />
        </a>

        <div className="hidden gap-8 text-sm font-semibold md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`transition-colors hover:text-vibrant-purple ${active === n.id ? 'text-vibrant-purple' : 'text-slate-500'}`}
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} disabled={switching} />
          <a
            href={PROFILE.resume}
            download="Joshita_Krishna_Resume.pdf"
            className="liquid-btn hidden rounded-full px-6 py-2 text-sm font-bold shadow-lg md:block"
          >
            Resume
          </a>
        </div>
      </nav>

      <main className="relative z-10 px-6 md:px-12 lg:px-24">
        <Hero />
        <ProjectsSection projects={projects} />

        <HoloSkills />

        <Experience />
        <ContactSection />
      </main>

      <footer className="relative z-10 mt-12 px-6 pb-16 md:px-12 lg:px-24">
        <div className="glass-panel flex flex-col items-center justify-between gap-8 rounded-[32px] border-white/40 p-8 md:flex-row md:p-12">
          <div className="text-center md:text-left">
            <BrandLogo size={30} />
            <p className="mt-2 text-sm font-medium italic text-slate-500">© 2026 Joshita Krishna. Psst: try the dark mode button.</p>
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a className="text-slate-500 transition-all hover:scale-105 hover:text-vibrant-purple" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-slate-500 transition-all hover:scale-105 hover:text-vibrant-purple" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
