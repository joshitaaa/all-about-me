import React, { useState } from 'react';
import { Download, Github, Linkedin, Mail, Radio } from 'lucide-react';
import { PROFILE } from '../../data';
import { CaveGame } from './useCaveGame';

const field =
  'w-full rounded-lg border border-amber-500/20 bg-black/40 px-4 py-2.5 font-mono text-sm text-amber-50 placeholder-stone-600 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400';
const label = 'ml-1 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-500';

export const SignalLevel: React.FC<{ game: CaveGame }> = ({ game }) => {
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
    game.signal();
  };

  const links = [
    { icon: Mail, label: 'Email', href: `mailto:${PROFILE.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: PROFILE.linkedin },
    { icon: Github, label: 'GitHub', href: PROFILE.github },
    { icon: Download, label: 'Resume', href: PROFILE.resume, download: true },
  ];

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-y-auto p-4 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:p-5">
      <div className="stone-panel flex flex-col rounded-2xl p-5">
        <h3 className="mb-3 flex items-center gap-2 border-b border-amber-500/20 pb-2 font-mono text-[11px] font-black uppercase tracking-widest text-amber-400">
          <Radio size={14} /> Quick Connect
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-stone-400">Skip the typing: open one of these and the flare fires.</p>
        <div className="grid flex-1 grid-cols-2 gap-3">
          {links.map(({ icon: Icon, label: text, href, download }) => (
            <a
              key={text}
              href={href}
              download={download ? 'Joshita_Krishna_Resume.pdf' : undefined}
              target={download || href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              onClick={game.signal}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-stone-600 bg-gradient-to-b from-stone-700 to-stone-800 py-5 font-mono text-xs font-bold uppercase tracking-wider text-stone-200 shadow-[0_3px_0_#0c0a09] transition hover:border-purple-400 hover:text-purple-200 active:translate-y-0.5 active:shadow-none"
            >
              <Icon size={22} /> {text}
            </a>
          ))}
        </div>
      </div>

      <div className="stone-panel flex flex-col justify-center rounded-2xl p-6 md:p-8">
        <h3 className="mb-1 font-mono text-2xl font-black text-amber-100">Send a signal</h3>
        <p className="mb-5 text-sm text-stone-400">Open to internships, collaborations and good conversations. Light a flare and I will see it.</p>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="s-name" className={label}>Name</label>
              <input id="s-name" name="name" required className={field} placeholder="Your name" type="text" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="s-email" className={label}>Email</label>
              <input id="s-email" name="email" required className={field} placeholder="you@example.com" type="email" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="s-msg" className={label}>Message</label>
            <textarea id="s-msg" name="message" required className={`${field} resize-none`} placeholder="How can I help?" rows={3} />
          </div>
          <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-mono text-sm font-black uppercase tracking-widest text-stone-950 transition hover:brightness-110">
            Fire the flare
          </button>
          {sent && (
            <p role="status" className="text-center font-mono text-xs text-amber-300">
              Opening your email app. If nothing happens, write to {PROFILE.email}.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};
