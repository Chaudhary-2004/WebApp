import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

interface InteractiveTerminalProps {
  open: boolean;
  theme: 'dark' | 'light';
  onClose: () => void;
  onNavigate: (hash: string) => void;
  onSetTheme: (theme: 'dark' | 'light') => void;
}

const KNOWN_COMMANDS = [
  'help',
  'whoami',
  'home',
  'projects',
  'about',
  'skills',
  'education',
  'achievements',
  'resume',
  'contact',
  'ls projects',
  'open terminator',
  'open battery',
  'open hospital',
  'open healthcare',
  'open voice',
  'open nexus',
  'patent',
  'links',
  'theme dark',
  'theme light',
  'clear',
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    type: 'accent',
    text: 'Shashwat Chaudhary · Interactive Navigation Shell',
  },
  {
    id: 2,
    type: 'out',
    text: 'Type "help" to list available commands, or try "ls projects", "open terminator", "resume", "contact".',
  },
];

export function InteractiveTerminal({
  open,
  theme,
  onClose,
  onNavigate,
  onSetTheme,
}: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(10);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  if (!open) return null;

  const pushLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((item) => ({ ...item, id: nextId.current++ })),
    ]);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const cmd = trimmed.toLowerCase();
    const out: Omit<TerminalLine, 'id'>[] = [{ type: 'cmd', text: trimmed }];

    if (cmd === 'clear') {
      setLines(INITIAL_LINES);
      return;
    }

    if (cmd === 'help') {
      out.push(
        { type: 'accent', text: 'Navigation commands:' },
        { type: 'out', text: '  home           Open homepage' },
        { type: 'out', text: '  projects       Open projects directory & comparison' },
        { type: 'out', text: '  resume         Open interactive resume & PDF download' },
        { type: 'out', text: '  contact        Open contact links & form' },
        { type: 'out', text: '  about          Jump to About & Focus on Home' },
        { type: 'out', text: '  skills         Jump to clickable Skills Matrix on Home' },
        { type: 'out', text: '  education      Jump to Education & Coursework timeline' },
        { type: 'out', text: '  achievements   Jump to Hackathons & Certifications' },
        { type: 'accent', text: 'Project & info commands:' },
        { type: 'out', text: '  ls projects    List all 6 engineering projects' },
        { type: 'out', text: '  open <name>    Open case study (terminator | battery | hospital | healthcare | voice | nexus)' },
        { type: 'out', text: '  whoami         Display short technical profile' },
        { type: 'out', text: '  patent         Show Patent Application No. 202641073777 info' },
        { type: 'out', text: '  links          Show verified GitHub, LinkedIn & demo URLs' },
        { type: 'out', text: '  theme [mode]   Toggle theme or set "dark" / "light"' },
        { type: 'out', text: '  clear          Reset terminal output' },
      );
      pushLines(out);
      return;
    }

    if (cmd === 'whoami') {
      out.push(
        { type: 'out', text: `${PROFILE.name} — ${PROFILE.roleLabel}` },
        { type: 'out', text: 'M.Tech CSE · Indian Institute of Technology Kharagpur (2026 – Present)' },
        { type: 'out', text: 'B.Tech CSE · VIT Vellore (2022 – 2026 · CGPA: 9.07)' },
        { type: 'out', text: 'Focus: Systems programming, OS, ML, reinforcement learning, distributed systems.' },
      );
      pushLines(out);
      return;
    }

    if (cmd === 'home') {
      onNavigate('#/');
      out.push({ type: 'accent', text: 'Navigated to Home (#/).' });
      pushLines(out);
      return;
    }
    if (cmd === 'projects') {
      onNavigate('#/projects');
      out.push({ type: 'accent', text: 'Navigated to Projects (#/projects).' });
      pushLines(out);
      return;
    }
    if (cmd === 'resume') {
      onNavigate('#/resume');
      out.push({ type: 'accent', text: 'Navigated to Resume (#/resume).' });
      pushLines(out);
      return;
    }
    if (cmd === 'contact') {
      onNavigate('#/contact');
      out.push({ type: 'accent', text: 'Navigated to Contact (#/contact).' });
      pushLines(out);
      return;
    }
    if (cmd === 'about') {
      onNavigate('#/?section=about-section');
      out.push({ type: 'accent', text: 'Jumped to About & Focus section.' });
      pushLines(out);
      return;
    }
    if (cmd === 'skills') {
      onNavigate('#/?section=skills-section');
      out.push({ type: 'accent', text: 'Jumped to clickable Skills Matrix.' });
      pushLines(out);
      return;
    }
    if (cmd === 'education') {
      onNavigate('#/?section=education-section');
      out.push({ type: 'accent', text: 'Jumped to Education timeline.' });
      pushLines(out);
      return;
    }
    if (cmd === 'achievements') {
      onNavigate('#/?section=achievements-section');
      out.push({ type: 'accent', text: 'Jumped to Achievements & Certifications.' });
      pushLines(out);
      return;
    }

    if (cmd === 'ls' || cmd === 'ls projects') {
      PROJECTS.forEach((p) => {
        out.push({
          type: p.status === 'In progress' ? 'accent' : 'out',
          text: `${p.index}. ${p.shortTitle.padEnd(23)} [${p.status}]  ${p.technologies.slice(0, 3).join(', ')}`,
        });
      });
      out.push({ type: 'out', text: 'Tip: run "open terminator" or "open hospital" to inspect a case study.' });
      pushLines(out);
      return;
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim();
      const match = PROJECTS.find(
        (p) =>
          p.slug.includes(target) ||
          p.id.includes(target) ||
          p.shortTitle.toLowerCase().includes(target),
      );
      if (match) {
        onNavigate(`#/projects/${match.slug}`);
        out.push({ type: 'accent', text: `Opened ${match.title}.` });
      } else {
        out.push({
          type: 'error',
          text: `No project matching "${target}". Run "ls projects" to view valid names.`,
        });
      }
      pushLines(out);
      return;
    }

    if (cmd === 'patent') {
      out.push(
        { type: 'accent', text: 'Patent Application No.: 202641073777' },
        { type: 'out', text: 'Project: Battery SOH & RUL Prediction using TDAN + ML Models' },
        { type: 'out', text: 'Portal: https://iprsearch.ipindia.gov.in/PublicSearch/' },
        { type: 'out', text: 'Note: Search using application number 202641073777 (CAPTCHA required).' },
      );
      pushLines(out);
      return;
    }

    if (cmd === 'links') {
      out.push(
        { type: 'out', text: `GitHub:    ${PROFILE.githubUrl}` },
        { type: 'out', text: `LinkedIn:  ${PROFILE.linkedinUrl}` },
        { type: 'out', text: 'Terminator: https://github.com/Chaudhary-2004/shashyTerminal' },
        { type: 'out', text: 'Battery:    https://github.com/Chaudhary-2004/battery-soh-repo' },
        { type: 'out', text: 'Hospital:   https://github.com/Chaudhary-2004/RL-Hospital-Scheduling-Reinforcement-Learning' },
        { type: 'out', text: 'Live Demo:  https://rl-hospital-scheduling-reinforcement-learning-qnmzexvccryzykg9.streamlit.app/' },
        { type: 'out', text: 'Assistant:  https://github.com/Chaudhary-2004/Desktop-Assistant' },
        { type: 'out', text: 'NEXUS:      https://github.com/Chaudhary-2004/NEXUS (In progress)' },
        { type: 'out', text: 'Healthcare: Repository URL pending confirmation' },
      );
      pushLines(out);
      return;
    }

    if (cmd === 'theme') {
      const next = theme === 'dark' ? 'light' : 'dark';
      onSetTheme(next);
      out.push({ type: 'accent', text: `Theme switched to ${next}.` });
      pushLines(out);
      return;
    }
    if (cmd === 'theme dark' || cmd === 'theme light') {
      const next = cmd.endsWith('dark') ? 'dark' : 'light';
      onSetTheme(next);
      out.push({ type: 'accent', text: `Theme set to ${next}.` });
      pushLines(out);
      return;
    }

    if (cmd === 'exit' || cmd === 'close') {
      onClose();
      return;
    }

    out.push({
      type: 'error',
      text: `Command not found: "${trimmed}". Type "help" for available commands.`,
    });
    pushLines(out);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const suggestion = KNOWN_COMMANDS.find((c) => c.startsWith(q));
      if (suggestion) setInput(suggestion);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const quickCommands = ['help', 'ls projects', 'open terminator', 'patent', 'resume', 'contact'];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive navigation terminal"
    >
      <button
        type="button"
        aria-label="Close terminal backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full sm:max-w-2xl rounded-t-xl sm:rounded-xl border border-[#303A44] bg-[#0C1014] text-[#E6EDF3] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#151B22] border-b border-[#2A333D]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#AAB4BE]">
            <TerminalIcon className="w-3.5 h-3.5 text-[#76B900]" />
            <span>shashwat@portfolio:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-[#82909E] hover:text-white transition-colors"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output viewport */}
        <div
          className="flex-1 overflow-y-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1.5 min-h-[260px]"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line) => (
            <div key={line.id} className="whitespace-pre-wrap break-words">
              {line.type === 'cmd' ? (
                <div>
                  <span className="text-[#76B900]">$ </span>
                  <span className="text-[#F5F7FA]">{line.text}</span>
                </div>
              ) : line.type === 'accent' ? (
                <div className="text-[#76B900]">{line.text}</div>
              ) : line.type === 'error' ? (
                <div className="text-[#F87171]">{line.text}</div>
              ) : (
                <div className="text-[#B8C4CF]">{line.text}</div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Quick-click command bar */}
        <div className="flex items-center gap-1.5 px-4 py-2 border-t border-[#222B34] bg-[#10151B] overflow-x-auto">
          {quickCommands.map((qCmd) => (
            <button
              key={qCmd}
              type="button"
              onClick={() => execute(qCmd)}
              className="px-2 py-1 text-[11px] font-mono rounded border border-[#2D3843] text-[#AAB4BE] hover:text-[#76B900] hover:border-[#76B900]/60 transition-colors whitespace-nowrap shrink-0"
            >
              {qCmd}
            </button>
          ))}
        </div>

        {/* Input row */}
        <div className="flex items-center gap-2 px-4 py-3 border-t border-[#2A333D] bg-[#0F141A] font-mono text-xs sm:text-[13px]">
          <span className="text-[#76B900] shrink-0">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Enter command (e.g. "help", "open terminator", Tab to autocomplete)'
            className="w-full bg-transparent text-[#F5F7FA] placeholder:text-[#667380] focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
