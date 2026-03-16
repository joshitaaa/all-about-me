import React, { useState, useRef } from 'react';
import { Project, SKILLS } from '../data';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Download, Cpu, ChevronDown, ExternalLink, Github, Linkedin, Mail, ArrowRight, X } from 'lucide-react';

interface HumanModeProps {
  projects: Project[];
  onModeToggle: () => void;
}

const FAQ_ITEMS = [
  {
    question: "What is your design philosophy?",
    answer: "I believe in 'Systemic Resilience & Visual Grace'. Every line of code should be as robust as it is beautiful. I focus on building scalable architectures that don't just work, but inspire."
  },
  {
    question: "Which technologies do you prefer?",
    answer: "I'm a polyglot engineer. I love the safety of Rust, the flexibility of TypeScript, and the raw power of Go. I choose the tool that best fits the architectural challenge at hand."
  },
  {
    question: "Are you available for freelance?",
    answer: "I am currently open to high-impact architectural challenges and innovative product collaborations. Let's build something that stands the test of time."
  }
];

interface ExpandablePillProps {
  question: string;
  answer: string;
}

const ExpandablePill: React.FC<ExpandablePillProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-8 py-4 rounded-full border transition-all duration-300 ${
          isOpen ? 'bg-vibrant-purple text-white border-vibrant-purple shadow-lg' : 'glass-panel text-slate-800 border-white/60 hover:border-vibrant-purple/50'
        }`}
      >
        <span className="font-medium text-lg">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-10 py-6 text-slate-600 leading-relaxed glass-panel mt-2 rounded-3xl border-white/40">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  onExpand: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onExpand }) => {
  return (
    <motion.div
      layoutId={`project-${project.id}`}
      onClick={onExpand}
      className="p-4 flex flex-col group relative cursor-pointer w-full rounded-[32px] bg-[#F0F4F8] shadow-[10px_10px_20px_#d1d9e6,-10px_-10px_20px_#ffffff]"
    >
      <div className="w-full h-56 rounded-[24px] mb-4 overflow-hidden relative flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-br from-vibrant-blue/20 to-vibrant-purple/20 group-hover:scale-110 transition-transform duration-500"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div>
            <h3 className="text-white font-bold text-lg mb-0.5">{project.name}</h3>
            <p className="text-white/80 text-xs font-medium">{project.tag}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
            <span className="text-white text-xs font-bold">{project.impactValue}%</span>
          </div>
        </div>
      </div>
      
      <div className="flex-grow rounded-[24px] p-5 bg-[#F0F4F8] shadow-[inset_5px_5px_10px_#d1d9e6,inset_-5px_-5px_10px_#ffffff] flex justify-between items-center">
        <div className="flex-1 pr-4">
          <h4 className="text-slate-700 font-bold text-sm mb-0.5 line-clamp-1">{project.humanDesc.split('.')[0]}</h4>
          <p className="text-slate-500 text-[11px] mb-3 line-clamp-1">{project.humanDesc.split('.')[1]?.trim() || 'Architectural solution'}</p>
          
          <div className="flex gap-4">
            <div className="flex flex-col">
              <span className="text-slate-800 font-bold text-xs">{project.tech[0]?.replace('src-', '') || 'Core'}</span>
              <span className="text-slate-400 text-[10px]">Tech</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-800 font-bold text-xs">{project.skills[0]?.replace('dst-', '') || 'Dev'}</span>
              <span className="text-slate-400 text-[10px]">Skill</span>
            </div>
          </div>
        </div>
        
        <button className="w-14 h-14 rounded-full bg-[#F0F4F8] shadow-[5px_5px_10px_#d1d9e6,-5px_-5px_10px_#ffffff] flex items-center justify-center flex-shrink-0 group-hover:shadow-[inset_5px_5px_10px_#d1d9e6,inset_-5px_-5px_10px_#ffffff] transition-all">
          <ArrowRight className="text-slate-600 w-6 h-6 -rotate-45" />
        </button>
      </div>
    </motion.div>
  );
};

export const HumanMode: React.FC<HumanModeProps> = ({ projects, onModeToggle }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expandedProject = projects.find(p => p.id === expandedId);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative min-h-screen w-full font-sans selection:bg-vibrant-purple/30 scroll-smooth" style={{
      background: 'radial-gradient(circle at 0% 100%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 100% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.05) 0%, transparent 50%)',
      backgroundColor: '#F8FAFC'
    }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/30 backdrop-blur-xl border-b border-white/40">
        <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center border-vibrant-purple/30 border">
            <span className="text-vibrant-purple text-xs font-bold">S</span>
          </div>
          <span className="font-serif text-slate-800">Architect.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
          <a className="hover:text-vibrant-purple transition-colors" href="#about">About</a>
          <a className="hover:text-vibrant-purple transition-colors" href="#projects">Projects</a>
          <a className="hover:text-vibrant-purple transition-colors" href="#skills">Skills</a>
          <a className="hover:text-vibrant-purple transition-colors" href="#contact">Contact</a>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex bg-white/40 rounded-lg p-1 border border-white/60 backdrop-blur-md">
            <button className="px-4 py-1.5 rounded bg-white text-slate-800 text-xs font-bold uppercase tracking-tighter shadow-sm">Human</button>
            <button onClick={onModeToggle} className="px-4 py-1.5 rounded text-slate-500 text-xs font-bold uppercase tracking-tighter hover:text-slate-800 transition-colors">Hacker</button>
          </div>

          <button className="liquid-btn hidden md:block px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            Resume
          </button>
        </div>
      </nav>

      <main className="pt-24 px-6 md:px-12 lg:px-24 relative z-10">
        {/* Hero Section */}
        <section className="min-h-[85vh] flex items-center justify-center py-20" id="about">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel max-w-6xl w-full p-12 md:p-24 rounded-[48px] relative overflow-hidden"
          >
            <div className="relative z-10 text-center">
              <span className="text-vibrant-purple font-bold tracking-widest text-xs uppercase mb-6 block">System Architect</span>
              <h1 className="text-5xl md:text-8xl font-serif leading-tight mb-8 text-slate-900">
                Bridging Raw Logic <br/>
                <span className="italic text-vibrant-blue/60">&amp;</span> <span className="section-gradient-text">Architectural Elegance.</span>
              </h1>
              <p className="max-w-2xl mx-auto text-slate-600 text-lg md:text-xl font-medium leading-relaxed mb-12">
                I design high-performance distributed systems where complexity is hidden behind seamless, refined interfaces. Engineering for scale, performance, and beauty.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a className="liquid-btn px-10 py-4 rounded-2xl text-lg font-bold hover:scale-105 transform transition" href="#projects">
                  Explore Works
                </a>
                <div className="flex items-center gap-4 px-6 py-4 glass-panel rounded-2xl border-white/60">
                  <span className="w-3 h-3 bg-vibrant-pink rounded-full animate-pulse shadow-[0_0_10px_rgba(236,72,153,0.6)]"></span>
                  <span className="text-sm font-bold text-slate-700">Available for Design Systems</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects Gallery */}
        <section className="py-24 max-w-7xl mx-auto" id="projects">
          <div className="mb-16">
            <h2 className="text-4xl font-serif mb-4 text-slate-900">Core Infrastructures</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
                onExpand={() => setExpandedId(project.id)}
              />
            ))}
          </div>
        </section>

        {/* App Store Style Expansion Overlay */}
        <AnimatePresence>
          {expandedId && expandedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-slate-900/20 backdrop-blur-md overflow-y-auto"
            >
              <motion.div
                layoutId={`project-${expandedId}`}
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="glass-panel w-full max-w-5xl rounded-[3rem] overflow-hidden relative z-10 border-white/60 shadow-2xl"
              >
                <button 
                  onClick={() => setExpandedId(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/80 transition-all z-50 border-white/60"
                >
                  <X size={24} className="text-slate-800" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-12 md:p-20 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
                    <div className="relative z-10">
                      <div className="mb-8">
                        <span className="text-xs font-mono font-bold text-vibrant-purple bg-vibrant-purple/10 px-4 py-2 rounded-full uppercase tracking-widest border border-vibrant-purple/20">
                          {expandedProject.tag}
                        </span>
                      </div>
                      <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 text-slate-900 leading-tight">
                        {expandedProject.name}
                      </h2>
                      <p className="text-xl text-slate-600 leading-relaxed mb-12 font-medium">
                        {expandedProject.humanDesc}
                      </p>
                      
                      <div className="space-y-8">
                        <div className="glass-panel p-6 rounded-3xl border-white/60">
                          <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Core Impact</h4>
                          <div className="flex items-center gap-6">
                            <div className="text-5xl font-serif section-gradient-text">{expandedProject.impactValue}%</div>
                            <div className="text-sm font-bold text-slate-600 uppercase tracking-widest leading-tight">
                              {expandedProject.impactLabel}
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Tech Stack</h4>
                          <div className="flex flex-wrap gap-3">
                            {expandedProject.tech.map(t => (
                              <span key={t} className="px-4 py-2 rounded-xl glass-panel border border-white/60 text-xs font-bold uppercase tracking-widest text-slate-700 shadow-sm">
                                {t.replace('src-', '')}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/30 p-12 md:p-20 flex flex-col justify-center border-l border-white/40 backdrop-blur-md">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold mb-8">Architectural Logic</h4>
                    <div className="sunk-card p-8 rounded-3xl font-mono text-sm text-slate-700 leading-relaxed">
                      {expandedProject.hackerDesc}
                    </div>
                    <div className="mt-12">
                      <button className="liquid-btn w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3">
                        <Github size={20} /> View Source Code
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skills Section - Polaroid Gallery on a String */}
        <section id="skills" className="py-24 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl font-serif mb-4 text-slate-900">The <span className="italic text-vibrant-purple">Toolkit</span></h2>
            <div className="w-16 h-1.5 bg-gradient-to-r from-vibrant-blue via-vibrant-purple to-vibrant-pink rounded-full mb-6"></div>
            <p className="text-slate-500 text-lg">A collection of instruments used to draft the future.</p>
          </div>
          
          <div className="relative pt-20 pb-24 w-full glass-panel rounded-[40px] border-white/60">
            <div className="overflow-x-auto pb-12 px-6 lg:px-12 snap-x snap-mandatory relative z-20 w-full custom-scrollbar">
              <div className="flex gap-12 pr-12 w-max items-start pt-4">
                {SKILLS.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 50, rotate: (i % 2 === 0 ? -5 : 5) }}
                    whileInView={{ opacity: 1, y: 0, rotate: (i % 2 === 0 ? -2 : 2) }}
                    viewport={{ once: false, margin: "-50px" }}
                    whileHover={{ y: -10, rotate: 0, scale: 1.05, zIndex: 50 }}
                    className="sunk-card flex-shrink-0 w-64 snap-center relative p-4 bg-white/40"
                  >
                    {/* Clothespin / Clip - Perfectly aligned with the top string */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-4 h-12 bg-white/80 backdrop-blur-md rounded-sm shadow-md z-30 flex flex-col items-center justify-between py-1 border border-white/60">
                      <div className="w-3 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-3 h-0.5 bg-slate-400 rounded-full"></div>
                    </div>
                    
                    <div className="aspect-square overflow-hidden mb-6 glass-panel rounded-2xl relative group/img border-white/50">
                      <img 
                        src={skill.image} 
                        alt={skill.name} 
                        className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 transition-all duration-700 scale-110 group-hover/img:scale-100 mix-blend-multiply opacity-80"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-vibrant-blue/20 to-vibrant-pink/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    </div>
                    <div className="text-center pb-2">
                      <p className="font-serif text-xl font-bold text-slate-800 tracking-tight">{skill.name}</p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-vibrant-purple font-black mt-2">{skill.category}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto glass-panel p-10 md:p-16 rounded-[48px] border-white/60 shadow-xl relative overflow-hidden">
            <h2 className="text-4xl font-serif mb-8 text-center text-slate-900 relative z-10">Contact Me</h2>
            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Name</label>
                <input className="w-full bg-white/50 border border-white/80 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-vibrant-purple focus:border-transparent text-slate-800 placeholder-slate-400 outline-none transition-all shadow-sm" placeholder="Your Name" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Email</label>
                <input className="w-full bg-white/50 border border-white/80 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-vibrant-purple focus:border-transparent text-slate-800 placeholder-slate-400 outline-none transition-all shadow-sm" placeholder="Email Address" type="email"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Message</label>
                <textarea className="w-full bg-white/50 border border-white/80 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-vibrant-purple focus:border-transparent text-slate-800 placeholder-slate-400 outline-none transition-all shadow-sm" placeholder="How can I help you?" rows={4}></textarea>
              </div>
              <button className="liquid-btn w-full py-5 rounded-2xl text-lg font-bold tracking-wide shadow-xl mt-4" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="mt-12 pb-16 px-6 md:px-12 lg:px-24 relative z-10">
        <div className="glass-panel rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 border-white/40">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-xl font-serif font-bold text-slate-800 tracking-tight flex items-center gap-2">
              <div className="w-6 h-6 rounded glass-panel flex items-center justify-center border-vibrant-purple/30 border">
                <span className="text-vibrant-purple text-[10px] font-bold">S</span>
              </div>
              Architect.
            </span>
            <p className="text-sm font-medium text-slate-500 italic">© 2024 System Architect. Built with Colorful Liquid Glass Engine.</p>
          </div>
          <div className="flex gap-8 text-sm font-bold tracking-widest uppercase">
            <a className="text-slate-500 hover:text-vibrant-purple transition-all hover:scale-105" href="#">GitHub</a>
            <a className="text-slate-500 hover:text-vibrant-purple transition-all hover:scale-105" href="#">LinkedIn</a>
            <a className="text-slate-500 hover:text-vibrant-purple transition-all hover:scale-105" href="#">Dribbble</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

