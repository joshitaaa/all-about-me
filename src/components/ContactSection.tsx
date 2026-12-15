import React, { useState } from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data';
import { SectionHeading } from './SectionHeading';

const field =
  'w-full border-0 border-b border-ink bg-transparent py-3 text-sm placeholder-muted/70 outline-none transition-colors focus:border-cobalt focus:shadow-[0_2px_0_var(--color-cobalt)]';
const label = 'text-sm text-muted';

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
    <section id="contact" className="mx-auto max-w-6xl py-24">
      <SectionHeading title="Say Hello" sub="Open to internships, collaborations and good conversations." />

      <div className="grid gap-12 border-t border-ink pt-10 md:grid-cols-[200px_1fr]">
        <ul className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col">
          {links.map(({ icon: Icon, label: text, href, download }) => (
            <li key={text}>
              <a
                href={href}
                download={download ? 'Joshita_Krishna_Resume.pdf' : undefined}
                target={download || href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-sm hover:text-cobalt"
              >
                <Icon size={16} /> <span className="underline underline-offset-4">{text}</span>
              </a>
            </li>
          ))}
        </ul>

        <form className="max-w-3xl space-y-6" onSubmit={onSubmit}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="c-name" className={label}>Name</label>
              <input id="c-name" name="name" required className={field} placeholder="Your name" type="text" />
            </div>
            <div>
              <label htmlFor="c-email" className={label}>Email</label>
              <input id="c-email" name="email" required className={field} placeholder="you@example.com" type="email" />
            </div>
          </div>
          <div>
            <label htmlFor="c-msg" className={label}>Message</label>
            <textarea id="c-msg" name="message" required className={field} placeholder="How can I help?" rows={4} />
          </div>
          <button type="submit" className="bg-ink px-10 py-4 text-sm text-paper transition-colors hover:bg-cobalt">
            Send message
          </button>
          {sent && (
            <p role="status" className="text-sm text-muted">
              Opening your email app. If nothing happens, write to {PROFILE.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};
