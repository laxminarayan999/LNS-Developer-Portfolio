import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Github,
  Mail,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Terminal from '../components/Terminal';
import GitHubStats from '../components/GitHubStats';
import GlassCard from '../components/GlassCard';
import useGitHub from '../hooks/useGitHub';

function TypingRole({ roles }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setText(roles[0]);
      return undefined;
    }
    const current = roles[index];
    let delay = deleting ? 45 : 90;
    let action;
    if (!deleting && text === current) {
      delay = 1200;
      action = () => setDeleting(true);
    } else if (deleting && text === '') {
      action = () => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % roles.length);
      };
    } else {
      action = () =>
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }
    const timeout = setTimeout(action, delay);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, roles]);

  return (
    <span className="font-mono-lns text-[var(--purple-accent)]">
      &gt; {text}
      <span className="animate-blink ml-0.5 text-[#C084FC]">_</span>
    </span>
  );
}

export default function Home({ onSound }) {
  const { profile, loading: githubLoading } = useGitHub();
  const [parallaxEnabled, setParallaxEnabled] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(py, { stiffness: 120, damping: 20 });
  const cardRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const cardRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    setParallaxEnabled(fine.matches && !reduced.matches);
  }, []);

  useEffect(() => {
    if (!parallaxEnabled) return undefined;
    const onMove = (event) => {
      px.set(event.clientX / window.innerWidth - 0.5);
      py.set(event.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [parallaxEnabled, px, py]);

  const featuredSkills = skillCategories.slice(0, 3);

  return (
    <div className="container-lns">
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[calc(100vh-2rem)] items-center py-24 sm:py-28">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-purple)] bg-[var(--purple-soft)] px-4 py-1.5 font-mono-lns text-xs tracking-[0.22em] text-[var(--purple-accent)]"
            >
              <Sparkles size={13} /> {personalInfo.brandName} // PORTFOLIO
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-7 font-mono-lns text-sm tracking-[0.3em] text-[var(--text-secondary)] sm:text-base"
            >
              {personalInfo.heroGreeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="font-display mt-3 text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl xl:text-[4.4rem]"
            >
              <span className="gradient-text">{personalInfo.heroName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-5 font-display text-lg font-medium text-[var(--text-primary)] sm:text-xl"
            >
              {personalInfo.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-3 min-h-[28px] text-sm sm:text-base"
            >
              <TypingRole roles={personalInfo.typingRoles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              “{personalInfo.tagline}”
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link
                to="/projects"
                onClick={() => onSound?.('click')}
                className="btn-lns btn-primary"
              >
                Explore My Projects <ArrowRight size={17} />
              </Link>
              <Link to="/contact" onClick={() => onSound?.('click')} className="btn-lns btn-ghost">
                <Mail size={17} /> Contact Me
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-4 font-mono-lns text-xs text-[var(--text-muted)]"
            >
              <span className="flex items-center gap-1.5">
                <Code2 size={14} className="text-[var(--purple-accent)]" /> Python · Data Science
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu size={14} className="text-[var(--purple-accent)]" /> {personalInfo.education.shortDegree} {personalInfo.education.year}
              </span>
            </motion.div>
          </div>

          {/* Glassmorphism profile card with mouse parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={parallaxEnabled ? { rotateX: cardRotateX, rotateY: cardRotateY, transformStyle: 'preserve-3d' } : undefined}
            className="relative mx-auto w-full max-w-[400px]"
          >
            <div className="absolute -inset-4 rounded-[30px] bg-[#8B5CF6]/15 blur-3xl" aria-hidden="true" />
            <GlassCard className="glass-sheen relative p-6 sm:p-7" hover={false}>
              <div className="flex items-center justify-between font-mono-lns text-[11px] text-[var(--purple-accent)]">
                <span>ID // {personalInfo.brandName}-001</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#C084FC] animate-pulse" /> ONLINE
                </span>
              </div>

              <div className="relative mx-auto mt-6 w-48 overflow-hidden rounded-2xl border border-[var(--border-purple)] bg-[var(--bg-secondary)] shadow-[0_0_35px_rgba(139,92,246,0.25)] sm:w-56">
                <img
                  src={personalInfo.profileImage}
                  alt="Profile photo placeholder — add your own photograph"
                  className="w-full object-cover"
                  loading="eager"
                />
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#C084FC]/40 bg-black/65 px-2.5 py-0.5 font-mono-lns text-[9px] text-[#C084FC] backdrop-blur-md">
                  ADD YOUR PHOTO
                </span>
              </div>

              <div className="mt-6 text-center">
                <h2 className="font-display text-xl font-bold">{personalInfo.fullName}</h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {personalInfo.professionalTitle}
                </p>
              </div>

              <hr className="glass-divider my-5" />

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="glass-soft rounded-xl p-3">
                  <div className="font-display text-lg font-bold text-[var(--purple-accent)]">
                    {personalInfo.education.shortDegree}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {personalInfo.education.year}
                  </div>
                </div>
                <div className="glass-soft rounded-xl p-3">
                  <div className="font-display text-lg font-bold text-[var(--purple-accent)]">
                    {personalInfo.learningFocus.length}+
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">Learning Focus</div>
                </div>
              </div>

              <div className="mt-5 flex justify-center gap-2">
                {[
                  { label: 'GitHub', url: personalInfo.github.url },
                  { label: 'LinkedIn', url: personalInfo.linkedin.url },
                  { label: 'Instagram', url: personalInfo.instagram.url },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSound?.('click')}
                    className="glass-soft rounded-lg px-3 py-1.5 font-mono-lns text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-purple)] hover:text-[var(--purple-accent)]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#home-about"
          onClick={() => onSound?.('click')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono-lns text-[10px] tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--purple-accent)]"
          aria-label="Scroll to About preview"
        >
          SCROLL
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ArrowDown size={15} />
          </motion.span>
        </motion.a>
      </section>

      {/* ================= ABOUT PREVIEW ================= */}
      <section id="home-about" className="section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">01 / About</span>
            <h2 className="section-title mt-5">
              Curious mind, <span className="gradient-text">practical builder</span>
            </h2>
            <p className="section-subtitle mt-5">{personalInfo.introduction}</p>
            <Link to="/about" onClick={() => onSound?.('click')} className="btn-lns btn-ghost mt-7">
              More About Me <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {personalInfo.learningFocus.map((focus, i) => (
              <GlassCard key={focus} className="p-5">
                <span className="font-mono-lns text-xs text-[var(--purple-accent)]">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold">{focus}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Actively exploring and building hands-on understanding.
                </p>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= SKILLS PREVIEW ================= */}
      <section className="section-pad">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">02 / Skills</span>
            <h2 className="section-title mt-4">
              Tools &amp; <span className="gradient-text">learning stack</span>
            </h2>
          </div>
          <Link to="/skills" onClick={() => onSound?.('click')} className="btn-lns btn-ghost">
            Full Skills Dashboard <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {featuredSkills.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
            >
              <GlassCard className="h-full p-6">
                <h3 className="font-display text-lg font-semibold text-[var(--purple-accent)]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{category.subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-lg border border-[var(--border-glass)] bg-[var(--bg-glass)] px-2.5 py-1 font-mono-lns text-[11px] text-[var(--text-primary)]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="section-pad">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">03 / Projects</span>
            <h2 className="section-title mt-4">
              Featured <span className="gradient-text">software projects</span>
            </h2>
          </div>
          <Link to="/projects" onClick={() => onSound?.('click')} className="btn-lns btn-ghost">
            All Projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-9 grid gap-7 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onSound={onSound} />
          ))}
        </div>
      </section>

      {/* ================= TERMINAL ================= */}
      <section className="section-pad">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">04 / Interactive Terminal</span>
          <h2 className="section-title mt-4">
            Explore via <span className="gradient-text">command line</span>
          </h2>
          <p className="section-subtitle mx-auto mt-3">
            Type <code className="font-mono-lns text-[var(--purple-accent)]">help</code> to see
            commands, use ↑ / ↓ for history. This is a simulated portfolio terminal.
          </p>
        </div>
        <div className="mx-auto mt-9 max-w-4xl">
          <Terminal onSound={onSound} />
        </div>
      </section>

      {/* ================= GITHUB PREVIEW ================= */}
      <section className="section-pad">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">05 / GitHub</span>
            <h2 className="section-title mt-4">
              Live <span className="gradient-text">GitHub stats</span>
            </h2>
          </div>
          <Link to="/github" onClick={() => onSound?.('click')} className="btn-lns btn-ghost">
            Open Dashboard <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-9">
          <GitHubStats profile={profile} loading={githubLoading} compact />
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section className="section-pad">
        <GlassCard className="glass-sheen relative overflow-hidden px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.22),transparent_60%)]" />
          <span className="section-eyebrow">
            <TerminalIcon size={13} /> 06 / Let&apos;s Connect
          </span>
          <h2 className="font-display mx-auto mt-5 max-w-2xl text-3xl font-bold sm:text-4xl">
            Have an idea, a question, or a collaboration in mind?
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            I&apos;m always open to learning from new projects and connecting with fellow developers
            and data enthusiasts.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" onClick={() => onSound?.('click')} className="btn-lns btn-primary">
              <Mail size={17} /> Contact Me
            </Link>
            <a
              href={personalInfo.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onSound?.('click')}
              className="btn-lns btn-ghost"
            >
              <Github size={17} /> {personalInfo.github.username}
            </a>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
