import { ArrowUpRight, Mail } from 'lucide-react';
import { Github, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigation } from '../data/navigation';
import { personalInfo } from '../data/personalInfo';
import { socialLinks } from '../data/socialLinks';

const icons = { Github, Linkedin, Instagram };

export default function Footer({ onClick }) {
  return (
    <footer className="relative mt-12 border-t border-[var(--border-glass)] bg-[var(--bg-glass)] backdrop-blur-xl">
      <div className="container-lns py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" onClick={onClick} className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] font-display text-sm font-bold text-[var(--purple-accent)]">
                {personalInfo.brandName}
              </span>
              <span className="font-display text-base font-bold tracking-wide">
                {personalInfo.fullName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {personalInfo.professionalTitle}. {personalInfo.tagline}
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              onClick={onClick}
              className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--purple-accent)] hover:underline"
            >
              <Mail size={16} />
              {personalInfo.email}
            </a>
          </div>

          <div>
            <h2 className="font-mono-lns text-xs tracking-[0.2em] text-[var(--purple-accent)] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClick}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--purple-accent)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono-lns text-xs tracking-[0.2em] text-[var(--purple-accent)] uppercase">
              Connect
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = icons[social.icon] || Github;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClick}
                    aria-label={`${social.label} (${social.handle}) — opens in new tab`}
                    title={`${social.label}: ${social.handle}`}
                    className="btn-icon"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
              <a
                href={`mailto:${personalInfo.email}`}
                onClick={onClick}
                aria-label="Send email"
                title={personalInfo.email}
                className="btn-icon"
              >
                <Mail size={17} />
              </a>
            </div>
            <p className="mt-5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
              Built with React, Vite &amp; Three.js
              <ArrowUpRight size={13} />
            </p>
          </div>
        </div>

        <hr className="glass-divider my-8" />
        <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-[var(--text-muted)] sm:flex-row sm:text-left">
          <span>
            © {new Date().getFullYear()} {personalInfo.fullName} ({personalInfo.brandName}). All
            rights reserved.
          </span>
          <span className="font-mono-lns">
            {personalInfo.education.shortDegree} · {personalInfo.education.university}
          </span>
        </div>
      </div>
    </footer>
  );
}
