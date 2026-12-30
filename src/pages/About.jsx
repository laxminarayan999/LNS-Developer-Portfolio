import { motion } from 'framer-motion';
import { BookOpen, BrainCircuit, Code2, Database, GraduationCap, Target } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';

const sections = [
  {
    icon: GraduationCap,
    title: 'My Background',
    text: `I am a ${personalInfo.education.year} ${personalInfo.education.shortDegree} student at ${personalInfo.education.university}, ${personalInfo.education.city}, ${personalInfo.education.state}, ${personalInfo.education.country}. My coursework and self-directed learning center on programming, databases, and practical software development.`,
  },
  {
    icon: Code2,
    title: 'Programming Interests',
    text: 'I enjoy writing clean, understandable code and solving problems through Python, C++, and Java. Building small software systems helps me connect classroom concepts with real-world workflows, from organizing records to designing user-friendly processes.',
  },
  {
    icon: BrainCircuit,
    title: 'Interest in Data Science',
    text: 'I am fascinated by how raw data becomes useful insight. I explore Python data libraries such as NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn while learning data cleaning, EDA, visualization, statistics, and machine learning fundamentals.',
  },
  {
    icon: Database,
    title: 'Databases & Software Development',
    text: 'I am interested in how applications store, query, and manage information reliably. SQL, database management, and structured record handling are recurring themes in the software projects I work on.',
  },
  {
    icon: BookOpen,
    title: 'My Learning Journey',
    text: 'My journey is built on steady curiosity: start with fundamentals, experiment with code, break things, fix them, and document what I learn. I continuously practice through projects, notes, and exploring new tools in the Python and web ecosystems.',
  },
  {
    icon: Target,
    title: 'Future Development Goals',
    text: 'I aim to strengthen my software engineering foundations, deepen my data analysis and machine learning skills, and contribute to meaningful, well-structured digital solutions as I grow from a student into a professional developer.',
  },
];

const timeline = [
  {
    year: '3rd Year · Current',
    title: personalInfo.education.degree,
    place: `${personalInfo.education.university}, ${personalInfo.education.city}`,
    detail: `Currently studying with academic interests in ${personalInfo.education.academicInterests.join(', ')}.`,
    current: true,
  },
  {
    year: 'Learning Focus',
    title: 'Python & Data Science Exploration',
    place: 'Self-directed practice & coursework',
    detail: personalInfo.learningFocus.join(' · '),
  },
];

export default function About({ onSound }) {
  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="About Me"
        title="The person behind"
        highlight="the code"
        subtitle={personalInfo.introduction}
      />

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Modern profile card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28"
        >
          <GlassCard className="glass-sheen p-6 sm:p-8" hover={false}>
            <div className="overflow-hidden rounded-2xl border border-[var(--border-purple)] bg-[var(--bg-secondary)]">
              <img
                src={personalInfo.profileImage}
                alt="Optional profile photograph placeholder"
                className="w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-4 font-mono-lns text-[11px] tracking-wider text-[var(--purple-accent)]">
              // OPTIONAL PHOTO PLACEHOLDER
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Replace <code>src/data/personalInfo.js → profileImage</code> with your own photograph
              in <code>public/images/</code>. No stock photo is used as an identity.
            </p>

            <hr className="glass-divider my-6" />

            <h2 className="font-display text-2xl font-bold">{personalInfo.fullName}</h2>
            <p className="mt-1 text-sm text-[var(--purple-accent)]">
              {personalInfo.professionalTitle}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <GraduationCap size={17} className="text-[var(--purple-accent)]" />
              {personalInfo.education.degree} ({personalInfo.education.year})
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {personalInfo.education.university}, {personalInfo.education.city}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {personalInfo.learningFocus.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[var(--border-purple)] bg-[var(--purple-soft)] px-2.5 py-1 font-mono-lns text-[11px] text-[var(--purple-accent)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Story sections */}
        <div className="grid gap-5">
          {sections.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
            >
              <GlassCard className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {text}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          {/* Animated education timeline */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4"
          >
            <h3 className="font-display text-xl font-bold">
              Learning <span className="gradient-text">timeline</span>
            </h3>
            <div className="relative mt-6 pl-7">
              <span className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-[var(--purple-neon)] to-transparent" />
              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative pb-6"
                >
                  <span
                    className={`absolute -left-[25px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                      item.current
                        ? 'border-[#C084FC] bg-[#8B5CF6] shadow-[0_0_14px_#A855F7]'
                        : 'border-[var(--border-purple)] bg-[var(--bg-card)]'
                    }`}
                  />
                  <GlassCard className="p-5">
                    <span className="font-mono-lns text-[11px] tracking-wider text-[var(--purple-accent)]">
                      {item.year}
                    </span>
                    <h4 className="mt-1 font-display text-base font-semibold">{item.title}</h4>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{item.place}</p>
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.detail}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
