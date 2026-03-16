import React, { useState, useRef } from 'react';
import { Project, SKILLS } from '../data';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue } from 'motion/react';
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
          isOpen ? 'bg-primary text-white border-primary shadow-lg' : 'bg-white text-slate-800 border-slate-200 hover:border-primary/50'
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
            <div className="px-10 py-6 text-slate-600 leading-relaxed">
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
  total: number;
  onToss: () => void;
  onExpand: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total, onToss, onExpand }) => {
  const isTop = index === total - 1;
  const y = useMotionValue(0);
  const rotate = (index - (total - 1)) * 2;
  const scale = 1 - (total - 1 - index) * 0.05;
  const opacity = 1 - (total - 1 - index) * 0.2;

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.y > 150) {
      onToss();
    }
  };

  return (
    <motion.div
      drag={isTop ? "y" : false}
      dragConstraints={{ top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}
      style={{ 
        y,
        zIndex: index,
        scale,
        opacity,
        rotate: isTop ? 0 : rotate,
      }}
      whileHover={isTop ? { scale: 1.02, y: -10 } : {}}
      onClick={isTop ? onExpand : undefined}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[500px] h-[450px] bg-white rounded-[3rem] p-10 border border-slate-200 shadow-2xl transition-shadow group overflow-hidden flex flex-col cursor-grab active:cursor-grabbing ${isTop ? 'cursor-pointer' : 'pointer-events-none'}`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="text-primary w-6 h-6 -rotate-45" />
      </div>
      
      <div className="mb-6">
        <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider">
          {project.tag}
        </span>
      </div>
      
      <h3 className="text-4xl font-serif font-bold mb-4 text-slate-900 group-hover:text-primary transition-colors leading-tight">
        {project.name}
      </h3>
      
      <p className="text-slate-600 mb-8 flex-grow leading-relaxed text-lg">
        {project.humanDesc}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map(t => (
          <span key={t} className="text-[10px] uppercase tracking-widest text-slate-400 font-bold border border-slate-200 px-2 py-1 rounded">
            {t.replace('src-', '')}
          </span>
        ))}
      </div>

      {isTop && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold animate-bounce">
          Drag down to toss
        </div>
      )}
    </motion.div>
  );
};

export const HumanMode: React.FC<HumanModeProps> = ({ projects, onModeToggle }) => {
  const [projectStack, setProjectStack] = useState(projects.map(p => p.id));
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  const handleToss = () => {
    setProjectStack(prev => {
      const newStack = [...prev];
      const top = newStack.pop();
      if (top) newStack.unshift(top);
      return newStack;
    });
  };

  const expandedProject = projects.find(p => p.id === expandedId);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative min-h-screen w-full bg-[#f8f6f6] text-slate-900 font-sans selection:bg-primary/30 scroll-smooth">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-[#f8f6f6]/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-3">
          <Cpu className="text-primary w-8 h-8" />
          <h1 className="font-serif italic text-2xl tracking-tight variable-weight cursor-default">
            Architect<span className="text-primary">.</span>sys
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-slate-600">
          <a className="hover:text-primary transition-colors" href="#about">About</a>
          <a className="hover:text-primary transition-colors" href="#projects">Projects</a>
          <a className="hover:text-primary transition-colors" href="#skills">Skills</a>
          <a className="hover:text-primary transition-colors" href="#contact">Contact</a>
          
          <div className="flex bg-slate-200/50 rounded-lg p-1 border border-slate-300">
            <button className="px-4 py-1.5 rounded bg-white text-slate-800 text-xs font-bold uppercase tracking-tighter shadow-sm">Human</button>
            <button onClick={onModeToggle} className="px-4 py-1.5 rounded text-slate-500 text-xs font-bold uppercase tracking-tighter hover:text-slate-800 transition-colors">Hacker</button>
          </div>

          <button className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
            <Download size={16} />
            Resume
          </button>
        </div>
      </nav>

      <main className="relative">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center px-6 lg:px-24 max-w-7xl mx-auto pt-20 relative overflow-hidden">
          <motion.div
            style={{ 
              y: useTransform(scrollYProgress, [0, 0.3], [0, -100]),
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0])
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent-blue font-serif italic text-xl mb-6 block">Digital Architect & Systems Engineer</span>
            <h2 className="text-7xl md:text-9xl font-serif leading-[0.9] mb-12 variable-weight cursor-default">
              The Ethereal <br/>
              <span className="text-primary italic">Blueprint</span>
            </h2>
            <div className="flex flex-col md:flex-row md:items-center gap-12">
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                I design resilient architectures that transcend traditional boundaries. From high-performance systems to elegant user experiences, I build the infrastructure of the future.
              </p>
              <motion.a 
                href="#projects"
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 text-primary font-bold uppercase tracking-widest group"
              >
                Explore Projects <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-slate-400">Scroll</span>
            <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent"></div>
          </motion.div>
          
          {/* Pronounced Parallax background element */}
          <motion.div 
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], [0, -800]),
              rotate: useTransform(scrollYProgress, [0, 1], [0, 90]),
              scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.5]),
              opacity: useTransform(scrollYProgress, [0, 0.5], [0.05, 0.15])
            }}
            className="absolute top-0 right-0 -z-10 pointer-events-none"
          >
            <Cpu size={1000} strokeWidth={0.1} className="text-primary" />
          </motion.div>
        </section>

        {/* About / FAQ Section */}
        <section id="about" className="py-32 px-6 lg:px-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-5xl font-serif mb-8">About the <span className="italic text-primary">Vision</span></h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-12">
                My work exists at the intersection of engineering precision and artistic intuition. I don't just write code; I draft blueprints for digital ecosystems that are built to last.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-serif text-primary mb-2">04+</p>
                  <p className="text-sm uppercase tracking-widest text-slate-400 font-bold">Years Experience</p>
                </div>
                <div>
                  <p className="text-4xl font-serif text-accent-blue mb-2">20+</p>
                  <p className="text-sm uppercase tracking-widest text-slate-400 font-bold">Projects Delivered</p>
                </div>
              </div>
            </div>
            <div className="w-full">
              <h3 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-8">Frequently Asked Questions</h3>
              {FAQ_ITEMS.map((item, i) => (
                <ExpandablePill key={i} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section - Draggable Stack */}
        <section id="projects" className="py-32 px-6 lg:px-24 max-w-7xl mx-auto overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
                Featured <br/>
                <span className="italic text-primary">Architectures</span>
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed mb-12 max-w-md">
                A curated selection of systems designed for resilience and grace. Drag cards down to cycle through the stack, or click to explore the blueprint.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  {projects.map((p, i) => (
                    <div key={p.id} className="w-12 h-12 rounded-full border-4 border-[#f8f6f6] bg-white flex items-center justify-center text-xs font-bold text-primary shadow-sm">
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                  {projects.length} Systems Drafted
                </span>
              </div>
            </div>

            <div className="lg:w-1/2 relative h-[600px] flex items-center justify-center">
              <AnimatePresence mode="popLayout">
                {projectStack.map((id, index) => {
                  const project = projects.find(p => p.id === id)!;
                  return (
                    <ProjectCard 
                      key={id} 
                      project={project} 
                      index={index} 
                      total={projectStack.length}
                      onToss={handleToss}
                      onExpand={() => setExpandedId(id)}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* App Store Style Expansion Overlay */}
        <AnimatePresence>
          {expandedId && expandedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-white/80 backdrop-blur-xl overflow-y-auto"
            >
              <motion.div
                layoutId={`project-${expandedId}`}
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl border border-slate-200 overflow-hidden relative"
              >
                <button 
                  onClick={() => setExpandedId(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all z-50"
                >
                  <X size={24} />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-12 md:p-20">
                    <div className="mb-8">
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-4 py-2 rounded-full uppercase tracking-widest">
                        {expandedProject.tag}
                      </span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 text-slate-900 leading-tight">
                      {expandedProject.name}
                    </h2>
                    <p className="text-xl text-slate-600 leading-relaxed mb-12">
                      {expandedProject.humanDesc}
                    </p>
                    
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Core Impact</h4>
                        <div className="flex items-center gap-6">
                          <div className="text-5xl font-serif text-primary">{expandedProject.impactValue}%</div>
                          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest leading-tight">
                            {expandedProject.impactLabel}
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-4">Tech Stack</h4>
                        <div className="flex flex-wrap gap-3">
                          {expandedProject.tech.map(t => (
                            <span key={t} className="px-4 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold uppercase tracking-widest text-slate-600">
                              {t.replace('src-', '')}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-12 md:p-20 flex flex-col justify-center border-l border-slate-200">
                    <h4 className="text-xs uppercase tracking-[0.3em] text-slate-400 font-bold mb-8">Architectural Logic</h4>
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm font-mono text-sm text-slate-600 leading-relaxed">
                      {expandedProject.hackerDesc}
                    </div>
                    <div className="mt-12">
                      <button className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3">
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
        <section id="skills" className="py-48 relative overflow-hidden bg-white/40">
          <div className="px-6 lg:px-24 max-w-7xl mx-auto text-center mb-64 relative z-30">
            <h2 className="text-6xl font-serif mb-6">The <span className="italic text-primary">Toolkit</span></h2>
            <p className="text-slate-500 text-lg">A collection of instruments used to draft the future.</p>
          </div>
          
          <div className="relative pt-64 pb-24">
            {/* The "String" - More visible rope-like string */}
            <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 1440 400" preserveAspectRatio="none">
                <path 
                  d="M-50,200 Q720,280 1490,200" 
                  fill="none" 
                  stroke="#94a3b8" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  className="drop-shadow-sm"
                />
              </svg>
            </div>
            
            <div className="flex overflow-x-auto pb-32 gap-20 px-12 lg:px-24 scrollbar-hide snap-x snap-mandatory relative z-20 w-full">
              <div className="flex gap-20 pr-24">
                {SKILLS.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 150, rotate: (i % 2 === 0 ? -20 : 20) }}
                    whileInView={{ opacity: 1, y: 0, rotate: (i % 2 === 0 ? -5 : 5) }}
                    viewport={{ once: false, margin: "-50px" }}
                    whileHover={{ y: -40, rotate: 0, scale: 1.15, zIndex: 50 }}
                    className="polaroid flex-shrink-0 w-80 snap-center relative"
                  >
                    {/* Clothespin / Clip - More detailed */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-6 h-16 bg-[#c0c0c0] rounded-sm shadow-lg z-30 flex flex-col items-center justify-between py-2 border border-slate-300">
                      <div className="w-4 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-4 h-0.5 bg-slate-400 rounded-full"></div>
                      <div className="w-4 h-0.5 bg-slate-400 rounded-full"></div>
                    </div>
                    
                    <div className="bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-100 rounded-sm">
                      <div className="aspect-square overflow-hidden mb-10 bg-slate-50 relative group/img">
                        <img 
                          src={skill.image} 
                          alt={skill.name} 
                          className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 transition-all duration-1000 scale-110 group-hover/img:scale-100"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none"></div>
                      </div>
                      <div className="text-center pb-8 border-t border-slate-50 pt-6">
                        <p className="font-serif text-3xl font-bold text-slate-800 tracking-tight">{skill.name}</p>
                        <p className="text-xs uppercase tracking-[0.3em] text-primary font-black mt-4">{skill.category}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 lg:px-24 max-w-7xl mx-auto">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-serif mb-8">Ready to <span className="italic text-primary">Collaborate?</span></h2>
              <p className="text-xl text-slate-400 mb-12 leading-relaxed">
                Whether you have a specific project in mind or just want to talk systems architecture, my inbox is always open.
              </p>
              <div className="flex flex-wrap gap-6">
                <a href="mailto:joshitakrishna@gmail.com" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all">
                  <Mail size={20} /> Say Hello
                </a>
                <div className="flex items-center gap-4">
                  <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                    <Github size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none">
              <div className="w-[600px] h-[600px] rounded-full border-[40px] border-primary"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Cpu className="text-primary w-6 h-6" />
            <span className="font-serif italic text-xl">Architect.sys</span>
          </div>
          <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">
            © 2024 ARCHITECT.SYS / ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-slate-600">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
