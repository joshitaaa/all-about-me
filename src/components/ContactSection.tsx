import React, { useState } from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data';
import { SectionHeading } from './SectionHeading';

const field =
  'w-full rounded-2xl border border-white/80 bg-white/50 px-6 py-4 text-slate-800 placeholder-slate-400 shadow-sm outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-vibrant-purple';
const label = 'ml-1 text-xs font-bold uppercase tracking-widest text-slate-500';

export const ContactSection: React.FC = () => {
  const [sent, setSent] = useState(false);

  // No backend: the form composes an email in the visitor's own mail app.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '');
    const from = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');
    const subject = encodeURIComponent(`Hello Joshita, from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const links = [
    { icon: Mail, label: 'Email', href: `mailto:${PROFILE.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: PROFILE.linkedin },
    { icon: Github, label: 'GitHub', href: PROFILE.github },
    { icon: Download, label: 'Resume', href: PROFILE.resume, download: true },
  ];

  return (
    <section id="contact" className="mx-auto max-w-4xl py-24">
      <SectionHeading title="Say Hello" sub="Open to internships, collaborations and good conversations." />

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {links.map(({ icon: Icon, label: text, href, download }) => (
          <a
            key={text}
            href={href}
            download={download ? 'Joshita_Krishna_Resume.pdf' : undefined}
            target={download || href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            className="glass-panel flex flex-col items-center gap-2 rounded-3xl border-white/60 py-5 text-sm font-bold text-slate-700 transition-all hover:-translate-y-1 hover:text-vibrant-purple hover:shadow-lg"
          >
            <Icon size={22} /> {text}
          </a>
        ))}
      </div>

      <div className="glass-panel rounded-[40px] border-white/60 p-8 shadow-xl md:p-14">
        <form className="space-y-5" onSubmit={onSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="c-name" className={label}>Name</label>
              <input id="c-name" name="name" required className={field} placeholder="Your name" type="text" />
            </div>
            <div className="space-y-2">
              <label htmlFor="c-email" className={label}>Email</label>
              <input id="c-email" name="email" required className={field} placeholder="you@example.com" type="email" />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="c-msg" className={label}>Message</label>
            <textarea id="c-msg" name="message" required className={field} placeholder="How can I help?" rows={4} />
          </div>
          <button type="submit" className="liquid-btn w-full rounded-2xl py-4 text-lg font-bold tracking-wide shadow-xl">
            Send Message
          </button>
          {sent && (
            <p role="status" className="text-center text-sm text-slate-500">
              Opening your email app. If nothing happens, write to {PROFILE.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
