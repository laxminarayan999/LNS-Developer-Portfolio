import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { socialLinks } from '../data/socialLinks';
import { isEmailConfigured, sendContactEmail, validateContactForm } from '../services/emailService';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';

const SOCIAL_ICONS = { Github, Linkedin, Instagram };
const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact({ onSound }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');
  const mountedAt = useRef(Date.now());
  const lastSubmit = useRef(0);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    onSound?.('click');

    // Simple time-based spam guard (humans take more than 1.5s to fill a form)
    if (Date.now() - mountedAt.current < 1500) {
      setStatus('error');
      setFeedback('Please take a moment before submitting the form.');
      return;
    }
    // Cooldown
    if (Date.now() - lastSubmit.current < 5000) {
      setStatus('error');
      setFeedback('Please wait a few seconds before sending another message.');
      return;
    }

    const validation = validateContactForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatus('error');
      setFeedback('Please correct the highlighted fields.');
      return;
    }

    lastSubmit.current = Date.now();
    setStatus('sending');
    setFeedback('');
    try {
      if (isEmailConfigured) {
        await sendContactEmail(form);
        setStatus('success');
        setFeedback(
          `Thank you, ${form.name.trim()}! Your message has been sent to ${personalInfo.email}.`
        );
        setForm(EMPTY);
      } else {
        // Fallback: open mailto so the message still reaches you
        const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
          `Contact: ${form.subject.trim()}`
        )}&body=${encodeURIComponent(
          `From: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`
        )}`;
        window.open(mailto, '_blank');
        setStatus('success');
        setFeedback(
          `Thank you, ${form.name.trim()}! I've opened your email client.`
        );
        setForm(EMPTY);
      }
    } catch (error) {
      setStatus('error');
      setFeedback(
        error.message || 'Something went wrong. Please try again or email directly.'
      );
    }
  };

  return (
    <div className="container-lns section-pad">
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        highlight="meaningful"
        subtitle={`Have a question, project idea, or just want to connect? Reach out at ${personalInfo.email} or use the form below.`}
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-6 sm:p-8" hover={false}>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold">Send a message</h2>
              <span className="flex items-center gap-1.5 font-mono-lns text-[10px] tracking-wider text-[var(--purple-accent)]">
                <ShieldCheck size={14} /> SECURE FORM
              </span>
            </div>

            {!isEmailConfigured && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-[var(--purple-accent)]" />
                <span>
                  EmailJS credentials are not configured yet. Copy <code>.env.example</code> to{' '}
                  <code>.env</code>, add your EmailJS keys, and restart the dev server. Until then,
                  you can reach me directly at{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[var(--purple-accent)] underline"
                  >
                    {personalInfo.email}
                  </a>
                  .
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Honeypot for spam prevention */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  value={form.website}
                  onChange={update('website')}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-lns text-xs tracking-wider text-[var(--text-secondary)]"
                  >
                    FULL NAME *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your full name"
                    className={`field-lns ${errors.name ? 'field-error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-lns text-xs tracking-wider text-[var(--text-secondary)]"
                  >
                    EMAIL ADDRESS *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    className={`field-lns ${errors.email ? 'field-error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-lns text-xs tracking-wider text-[var(--text-secondary)]"
                >
                  SUBJECT *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="What would you like to discuss?"
                  className={`field-lns ${errors.subject ? 'field-error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-[#F87171]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-lns text-xs tracking-wider text-[var(--text-secondary)]"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Write your message here..."
                  className={`field-lns resize-y ${errors.message ? 'field-error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    role="alert"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                      status === 'success'
                        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-[#F87171]/40 bg-red-500/10 text-[#FCA5A5]'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    )}
                    <span>{feedback}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-lns btn-primary w-full disabled:opacity-65"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={17} /> Send Message
                  </>
                )}
              </button>
            </form>
          </GlassCard>
        </motion.div>

        {/* Social cards & direct contact */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <GlassCard className="p-6 sm:p-7" hover={false}>
            <span className="font-mono-lns text-xs tracking-[0.18em] text-[var(--purple-accent)] uppercase">
              Direct Email
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              onClick={() => onSound?.('click')}
              className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-glass)] p-4 transition-colors hover:border-[var(--border-purple)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--purple-soft)] text-[var(--purple-accent)]">
                <Mail size={18} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono-lns text-[10px] tracking-wider text-[var(--text-muted)]">
                  CLICK TO EMAIL
                </span>
                <span className="block break-all text-sm font-medium">
                  {personalInfo.email}
                </span>
              </span>
            </a>
          </GlassCard>

          <div>
            <h2 className="font-display text-xl font-bold">
              Find me <span className="gradient-text">online</span>
            </h2>
            <div className="mt-4 space-y-3">
              {socialLinks.map((social, index) => {
                const Icon = SOCIAL_ICONS[social.icon] || Github;
                return (
                  <motion.a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onSound?.('click')}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="glass-card flex items-center gap-4 p-4"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border-purple)] bg-[var(--purple-soft)] text-[var(--purple-accent)]">
                      <Icon size={21} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-semibold">{social.label}</p>
                      <p className="truncate font-mono-lns text-xs text-[var(--purple-accent)]">
                        {social.handle}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                        {social.description}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              All social links open in a new tab. Update URLs in one place:{' '}
              <code className="font-mono-lns text-[var(--purple-accent)]">
                src/data/personalInfo.js
              </code>
              .
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
