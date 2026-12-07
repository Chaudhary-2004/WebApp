import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Search,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  COURSEWORK,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface SearchEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
  external?: boolean;
  icon: typeof Home;
}

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (hash: string) => void;
  onSelectSkill?: (skillName: string) => void;
}

export function CommandSearch({
  open,
  onClose,
  onNavigate,
  onSelectSkill,
}: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [
      {
        id: 'nav-home',
        group: 'Pages',
        title: 'Home',
        subtitle: 'Hero, engineering identity, featured work, and skills matrix',
        keywords: 'home landing overview profile about',
        icon: Home,
        action: () => onNavigate('#/'),
      },
      {
        id: 'nav-projects',
        group: 'Pages',
        title: 'Projects',
        subtitle: 'All 6 engineering projects, filters, and side-by-side comparison',
        keywords: 'projects case studies portfolio work',
        icon: FolderGit2,
        action: () => onNavigate('#/projects'),
      },
      {
        id: 'nav-resume',
        group: 'Pages',
        title: 'Resume',
        subtitle: 'Preview, download Shashwat_Chaudhary_Resume.pdf, and print view',
        keywords: 'resume cv pdf download print education',
        icon: FileText,
        action: () => onNavigate('#/resume'),
      },
      {
        id: 'nav-contact',
        group: 'Pages',
        title: 'Contact',
        subtitle: 'LinkedIn, GitHub, email status, and contact form',
        keywords: 'contact email message linkedin github phone',
        icon: Mail,
        action: () => onNavigate('#/contact'),
      },
    ];

    for (const project of PROJECTS) {
      items.push({
        id: `proj-${project.id}`,
        group: 'Projects',
        title: project.title,
        subtitle: `${project.category} · ${project.status} · ${project.technologies.slice(0, 4).join(', ')}`,
        keywords: `${project.title} ${project.summary} ${project.technologies.join(' ')} ${project.patentNumber ?? ''}`,
        icon: FolderGit2,
        action: () => onNavigate(`#/projects/${project.slug}`),
      });
    }

    for (const group of SKILL_GROUPS) {
      for (const skill of group.skills) {
        items.push({
          id: `skill-${group.category}-${skill.name}`,
          group: 'Skills',
          title: skill.name,
          subtitle: `${group.category} · ${
            skill.projectIds.length > 0
              ? `Used in ${skill.projectIds.length} project${skill.projectIds.length > 1 ? 's' : ''}`
              : skill.note ?? 'Core competency'
          }`,
          keywords: `${skill.name} ${group.category} skill technology`,
          icon: Code2,
          action: () => {
            if (onSelectSkill) onSelectSkill(skill.name);
            onNavigate('#/?section=skills-section');
          },
        });
      }
    }

    for (const cert of CERTIFICATIONS) {
      items.push({
        id: `cert-${cert.issuerCode}`,
        group: 'Certifications',
        title: cert.name,
        subtitle: `${cert.issuer} · ${cert.statusNote}`,
        keywords: `${cert.name} ${cert.issuer} certification cloud`,
        icon: Award,
        action: () => onNavigate('#/?section=achievements-section'),
      });
    }

    for (const course of COURSEWORK) {
      items.push({
        id: `course-${course}`,
        group: 'Coursework',
        title: course,
        subtitle: 'Relevant CS coursework · IIT Kharagpur / VIT Vellore',
        keywords: `${course} coursework subject academic`,
        icon: BookOpen,
        action: () => onNavigate('#/?section=education-section'),
      });
    }

    items.push(
      {
        id: 'ext-github',
        group: 'Verified Links',
        title: 'GitHub Profile',
        subtitle: PROFILE.githubUrl,
        keywords: 'github code repositories external',
        icon: ArrowUpRight,
        external: true,
        action: () => {
          const a = document.createElement('a');
          a.href = PROFILE.githubUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Verified Links',
        title: 'LinkedIn Profile',
        subtitle: PROFILE.linkedinUrl,
        keywords: 'linkedin profile external social',
        icon: ArrowUpRight,
        external: true,
        action: () => {
          const a = document.createElement('a');
          a.href = PROFILE.linkedinUrl;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
      {
        id: 'ext-patent',
        group: 'Verified Links',
        title: 'Patent 202641073777 — IP India Search Portal',
        subtitle: 'https://iprsearch.ipindia.gov.in/PublicSearch/',
        keywords: 'patent 202641073777 battery ip india verification',
        icon: ArrowUpRight,
        external: true,
        action: () => {
          const a = document.createElement('a');
          a.href = 'https://iprsearch.ipindia.gov.in/PublicSearch/';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
      {
        id: 'ext-streamlit',
        group: 'Verified Links',
        title: 'Hospital Scheduling RL — Live Streamlit Demo',
        subtitle: 'Interactive reinforcement learning analytics dashboard',
        keywords: 'streamlit live demo hospital scheduling rl',
        icon: ArrowUpRight,
        external: true,
        action: () => {
          const a = document.createElement('a');
          a.href =
            'https://rl-hospital-scheduling-reinforcement-learning-qnmzexvccryzykg9.streamlit.app/';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.click();
        },
      },
    );

    return items;
  }, [onNavigate, onSelectSkill]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 14);
    return entries
      .filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.subtitle.toLowerCase().includes(q) ||
          entry.keywords.toLowerCase().includes(q),
      )
      .slice(0, 18);
  }, [entries, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
      onClose();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
    >
      <button
        type="button"
        aria-label="Close search dialog"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
      />
      <div
        className="relative z-10 w-full max-w-xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)]">
          <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, patent 202641073777, coursework..."
            className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-main)]"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
              No results matched &ldquo;{query}&rdquo;. Try searching for &ldquo;Terminator&rdquo;,
              &ldquo;PyTorch&rdquo;, &ldquo;DDQN&rdquo;, or &ldquo;Resume&rdquo;.
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const Icon = entry.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    entry.action();
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-[#76B900]/12 text-[var(--text-main)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[var(--text-main)] truncate">
                      {entry.title}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] truncate">
                      {entry.group} · {entry.subtitle}
                    </div>
                  </div>
                  {entry.external && (
                    <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                      External
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] bg-[var(--bg-main)]/50">
          <span>↑↓ to move · Enter to open · Esc to close</span>
          <span className="font-mono tabular-nums">{filtered.length} shown</span>
        </div>
      </div>
    </div>
  );
}
