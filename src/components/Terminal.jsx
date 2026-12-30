import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

const WELCOME = [
  { type: 'system', text: `LNS Portfolio Shell v1.0 — ${personalInfo.fullName}` },
  { type: 'muted', text: 'Simulated portfolio terminal. Type "help" to see available commands.' },
];

function getResponse(command, args, navigate) {
  const cmd = command.toLowerCase();
  switch (cmd) {
    case 'help':
      return [
        { type: 'accent', text: 'Available commands:' },
        { type: 'line', text: '  help       Show this command list' },
        { type: 'line', text: '  about      Short introduction' },
        { type: 'line', text: '  skills     Learning focus and skill categories' },
        { type: 'line', text: '  projects   List featured projects' },
        { type: 'line', text: '  github     Open GitHub profile' },
        { type: 'line', text: '  education  Academic background' },
        { type: 'line', text: '  contact    Email and social links' },
        { type: 'line', text: '  whoami     Identity info' },
        { type: 'line', text: '  date       Current local date and time' },
        { type: 'line', text: '  clear      Clear terminal output' },
      ];
    case 'about':
      return [
        { type: 'accent', text: personalInfo.professionalTitle },
        { type: 'line', text: personalInfo.introduction },
      ];
    case 'skills':
      return [
        { type: 'accent', text: 'Skills & learning interests:' },
        ...skillCategories.map((c) => ({
          type: 'line',
          text: `  [${c.title}] ${c.skills.map((s) => s.name).join(', ')}`,
        })),
      ];
    case 'projects':
      return [
        { type: 'accent', text: 'Featured projects:' },
        ...projects.map((p, i) => ({ type: 'line', text: `  ${i + 1}. ${p.name} — ${p.description}` })),
        { type: 'muted', text: '  Run "open projects" to visit the Projects page.' },
      ];
    case 'github':
      return [
        { type: 'line', text: `GitHub: ${personalInfo.github.username} — ${personalInfo.github.url}` },
        { type: 'muted', text: 'Opening GitHub page...' },
        ...(navigate ? [] : []),
      ];
    case 'education':
      return [
        { type: 'accent', text: personalInfo.education.degree },
        {
          type: 'line',
          text: `${personalInfo.education.university}, ${personalInfo.education.city}, ${personalInfo.education.state}, ${personalInfo.education.country} — ${personalInfo.education.status}: ${personalInfo.education.year}`,
        },
      ];
    case 'contact':
      return [
        { type: 'line', text: `Email: ${personalInfo.email}` },
        { type: 'line', text: `GitHub: ${personalInfo.github.url}` },
        { type: 'line', text: `LinkedIn: ${personalInfo.linkedin.url}` },
        { type: 'line', text: `Instagram: ${personalInfo.instagram.url}` },
      ];
    case 'whoami':
      return [
        { type: 'accent', text: `${personalInfo.fullName} (${personalInfo.brandName})` },
        { type: 'line', text: personalInfo.professionalTitle },
      ];
    case 'date':
      return [{ type: 'line', text: new Date().toLocaleString() }];
    case 'clear':
      return [];
    case 'open':
      return [{ type: 'muted', text: `Use the navigation bar to open the ${args || 'portfolio'} page.` }];
    default:
      return [
        { type: 'error', text: `Command not found: ${command}. Type "help" for available commands.` },
      ];
  }
}

export default function Terminal({ onSound, onNavigate }) {
  const [lines, setLines] = useState(WELCOME);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [typing, setTyping] = useState(false);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines, typing]);

  const runCommand = async (raw) => {
    const value = raw.trim();
    if (!value || typing) return;
    onSound?.('terminal');

    const [command, ...rest] = value.split(/\s+/);
    const [echo, response] = [
      { type: 'input', text: `visitor@lns:~$ ${value}` },
      getResponse(command, rest.join(' '), onNavigate),
    ];

    setHistory((prev) => [value, ...prev].slice(0, 30));
    setHistoryIndex(-1);
    setInput('');

    if (command.toLowerCase() === 'clear') {
      setLines([]);
      return;
    }

    setLines((prev) => [...prev, echo]);
    if (response.length === 0) return;

    // Animated line-by-line output
    setTyping(true);
    for (let i = 0; i < response.length; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 55));
      setLines((prev) => [...prev, response[i]]);
    }
    setTyping(false);

    if (command.toLowerCase() === 'github') {
      window.open(personalInfo.github.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(input);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    }
  };

  const lineClass = {
    system: 'text-[var(--purple-accent)] font-semibold',
    accent: 'text-[#C084FC]',
    muted: 'text-[#A1A1AA]',
    input: 'text-[#F8FAFC]',
    line: 'text-[#E4E4E7]',
    error: 'text-[#F87171]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="glass-terminal terminal-scanline relative overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-[#A855F7]/25 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C084FC]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A1A1AA]/50" />
          <span className="ml-2 flex items-center gap-1.5 font-mono-lns text-xs text-[#C084FC]">
            <TerminalIcon size={13} /> lns@portfolio: ~
          </span>
        </div>
        <span className="hidden font-mono-lns text-[10px] tracking-widest text-[#A1A1AA] sm:block">
          INTERACTIVE SHELL
        </span>
      </div>

      <div
        ref={outputRef}
        className="h-[300px] overflow-y-auto px-4 py-4 font-mono-lns text-[12.5px] leading-relaxed sm:h-[340px] sm:px-5 sm:text-[13px]"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((line, index) => (
          <div key={index} className={`whitespace-pre-wrap break-words ${lineClass[line.type]}`}>
            {line.text}
          </div>
        ))}
        {typing && (
          <div className="mt-1 text-[#C084FC]">
            <span className="animate-blink">▌</span>
          </div>
        )}
      </div>

      <div
        className="flex items-center gap-2 border-t border-[#A855F7]/25 px-4 py-3 font-mono-lns text-[13px] sm:px-5"
        onClick={() => inputRef.current?.focus()}
      >
        <span className="shrink-0 text-[#C084FC]">visitor@lns:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          placeholder="type 'help' and press Enter"
          autoComplete="off"
          spellCheck="false"
          className="w-full border-0 bg-transparent text-[#F8FAFC] placeholder-[#71717A] focus:outline-none"
        />
      </div>
    </motion.div>
  );
}
