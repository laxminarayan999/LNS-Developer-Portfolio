import { motion } from 'framer-motion';
import { BookOpen, Building2, Calendar, Code2, Database, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';

export default function Education() {
  const { education } = personalInfo;

  const timeline = [
    {
      step: '01',
      label: education.status,
      title: education.degree,
      subtitle: `${education.university}, ${education.city}`,
      detail: `Currently in ${education.year}. Focusing on programming fundamentals, databases, software development, and progressively exploring data science and Python analysis workflows.`,
      current: true,
    },
    {
      step: '02',
      label: 'Core Academic Interests',
      title: 'Building a Foundation',
      subtitle: 'Coursework & self-directed study',
      detail: education.academicInterests.join(' · '),
    },
    {
      step: '03',
      label: 'Ongoing Direction',
      title: 'Practical Projects & Continuous Learning',
      subtitle: 'Applied software + data exploration',
      detail:
        'Applying concepts through software projects, experimenting with Python data libraries, and strengthening technical communication through version control and documentation.',
    },
  ];

  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="Education"
        title="Academic foundation &"
        highlight="learning path"
        subtitle={`${education.degree} at ${education.university}, ${education.city}, ${education.state}, ${education.country}.`}
      />

      {/* Main degree card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-12"
      >
        <GlassCard className="glass-sheen overflow-hidden p-7 sm:p-10" hover={false}>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)] shadow-[0_0_28px_rgba(139,92,246,0.25)]">
                <GraduationCap size={30} />
              </span>
              <div>
                <span className="section-eyebrow">{education.status} · {education.year}</span>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  {education.degree}
                </h2>
                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1.5">
                    <Building2 size={15} className="text-[var(--purple-accent)]" />
                    {education.university}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={15} className="text-[var(--purple-accent)]" />
                    {education.city}, {education.state}, {education.country}
                  </span>
                </p>
              </div>
            </div>
            <div className="glass-soft shrink-0 rounded-2xl px-5 py-4 text-center">
              <Calendar size={18} className="mx-auto text-[var(--purple-accent)]" />
              <p className="mt-2 font-display text-xl font-bold">{education.year}</p>
              <p className="font-mono-lns text-[10px] tracking-wider text-[var(--text-muted)]">
                CURRENT STATUS
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Animated education timeline */}
        <div>
          <h2 className="font-display text-2xl font-bold">
            Education <span className="gradient-text">timeline</span>
          </h2>
          <div className="relative mt-7 pl-8">
            <span className="absolute bottom-4 left-[11px] top-3 w-px bg-gradient-to-b from-[var(--purple-neon)] via-[var(--purple-primary)] to-transparent" />
            {timeline.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="relative pb-6"
              >
                <span
                  className={`absolute -left-[29px] top-5 grid h-6 w-6 place-items-center rounded-full border font-mono-lns text-[10px] ${
                    item.current
                      ? 'border-[#C084FC] bg-[#8B5CF6] text-white shadow-[0_0_16px_#A855F7]'
                      : 'border-[var(--border-purple)] bg-[var(--bg-card)] text-[var(--purple-accent)]'
                  }`}
                >
                  {index + 1}
                </span>
                <GlassCard className="p-6">
                  <span className="font-mono-lns text-[11px] tracking-[0.16em] text-[var(--purple-accent)] uppercase">
                    {item.label}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Academic interests */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <GlassCard className="p-6 sm:p-7" hover={false}>
            <span className="flex items-center gap-2 font-mono-lns text-xs tracking-[0.18em] text-[var(--purple-accent)] uppercase">
              <Sparkles size={14} /> Academic Interests
            </span>
            <div className="mt-5 space-y-3">
              {education.academicInterests.map((interest, index) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="glass-soft flex items-center gap-3 px-4 py-3"
                >
                  {index % 3 === 0 ? (
                    <Code2 size={17} className="text-[var(--purple-accent)]" />
                  ) : index % 3 === 1 ? (
                    <Database size={17} className="text-[var(--purple-accent)]" />
                  ) : (
                    <BookOpen size={17} className="text-[var(--purple-accent)]" />
                  )}
                  <span className="text-sm font-medium">{interest}</span>
                </motion.div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
              This page intentionally lists only verified academic information — no marks, grades,
              awards, or certificates are claimed.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
