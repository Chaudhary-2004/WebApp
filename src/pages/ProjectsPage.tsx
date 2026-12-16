import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Columns3,
  Copy,
  ExternalLink,
  Github,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../types';

interface ProjectsPageProps {
  onNavigate: (hash: string) => void;
  onNotify: (msg: string) => void;
}

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Systems',
  'AI & ML',
  'Reinforcement Learning',
  'Automation',
  'Distributed Systems',
];

type SortKey = 'featured' | 'category' | 'title';

export function ProjectsPage({ onNavigate, onNotify }: ProjectsPageProps) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareTable, setShowCompareTable] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        (p.patentNumber?.includes(q) ?? false)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') return a.featuredRank - b.featuredRank;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return a.title.localeCompare(b.title);
    });
  }, [category, search, sortBy]);

  const comparedProjects = useMemo(
    () => compareIds.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean) as Project[],
    [compareIds],
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        onNotify('You can compare up to 3 projects side by side.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const copyRepoUrl = async (proj: Project) => {
    const target = proj.githubCloneUrl ?? proj.githubUrl;
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target);
      setCopiedId(proj.id);
      onNotify(`Copied ${proj.shortTitle} repository URL.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify('Unable to access clipboard in this browser context.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
          6 Projects · 5 Completed · 1 In progress
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
          Engineering Projects
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          Case studies detailing architecture, low-level implementation, evaluation methodologies, verified repositories, live demos, and published patent records.
        </p>
      </div>

      {/* Controls */}
      <div className="space-y-4 pb-6 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by title, technology (C, PyTorch, DQN), or patent..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span>Sort</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="px-2.5 py-2 text-xs font-medium rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)]"
              >
                <option value="featured">Featured order</option>
                <option value="category">Category</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setShowCompareTable((v) => !v)}
              disabled={compareIds.length < 2}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                compareIds.length >= 2
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60 cursor-not-allowed'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {showCompareTable ? 'Hide Comparison' : `Compare (${compareIds.length}/3)`}
              </span>
            </button>
          </div>
        </div>

        {/* Category segmented buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[#76B900]/14 text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Matrix */}
      {showCompareTable && comparedProjects.length >= 2 && (
        <section
          aria-label="Project comparison table"
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-subtle)]">
            <h2 className="font-display text-sm font-semibold text-[var(--text-main)]">
              Side-by-Side Comparison ({comparedProjects.length} selected)
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCompareIds([]);
                  setShowCompareTable(false);
                }}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setShowCompareTable(false)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
                aria-label="Close comparison table"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40">
                  <th className="py-3 px-4 font-medium text-[var(--text-muted)] w-36">Dimension</th>
                  {comparedProjects.map((p) => (
                    <th key={p.id} className="py-3 px-4 font-display font-semibold text-[var(--text-main)]">
                      {p.shortTitle}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Status</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4 font-mono text-xs">
                      <span
                        className={
                          p.status === 'In progress'
                            ? 'text-[var(--accent-cyan)]'
                            : 'text-[var(--accent-primary)]'
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Domain</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4">{p.comparison.domain}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Primary Stack</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4">{p.comparison.primaryLanguage}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Architecture</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4">{p.comparison.architecture}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Key Mechanism</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4">{p.comparison.keyMechanism}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[var(--text-muted)]">Verification</td>
                  {comparedProjects.map((p) => (
                    <td key={p.id} className="py-3 px-4">{p.comparison.verification}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-12 text-center space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setSearch('');
            }}
            className="px-4 py-2 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-primary)]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((proj) => {
            const isCompared = compareIds.includes(proj.id);
            const isInProgress = proj.status === 'In progress';
            return (
              <article
                key={proj.id}
                className={`rounded-xl border bg-[var(--bg-card)] p-6 flex flex-col justify-between gap-5 transition-colors duration-150 ${
                  isCompared
                    ? 'border-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-mono text-[var(--text-muted)]">
                      {proj.index} · {proj.category}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span
                        className={
                          isInProgress
                            ? 'text-[var(--accent-cyan)]'
                            : 'text-[var(--accent-primary)]'
                        }
                      >
                        {proj.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(proj.id)}
                      className={`text-[11px] font-mono px-2 py-0.5 rounded border transition-colors whitespace-nowrap shrink-0 ${
                        isCompared
                          ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {isCompared ? 'Selected' : '+ Compare'}
                    </button>
                  </div>

                  <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                      className="text-left hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {proj.title}
                    </button>
                  </h2>

                  {proj.screenshots?.[0] && (
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                      className="group block w-full rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-black text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-cyan)]/50 hover:shadow-[0_12px_30px_-16px_rgba(54,197,240,0.55)]"
                      aria-label={`Open ${proj.shortTitle} case study`}
                    >
                      <img
                        src={proj.screenshots[0]}
                        alt={`${proj.shortTitle} project screenshot`}
                        className="w-full h-44 object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </button>
                  )}

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {proj.summary}
                  </p>

                  {proj.patentNumber && (
                    <div className="text-xs font-mono text-[var(--accent-primary)] tabular-nums">
                      Patent Application No.: {proj.patentNumber}
                    </div>
                  )}

                  <div className="pt-1 text-xs text-[var(--text-muted)]">
                    {proj.technologies.join(' · ')}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
                    >
                      <span>{isInProgress ? 'View Roadmap' : 'Case Study'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {proj.githubUrl ? (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-[var(--text-muted)] px-1">
                        {proj.githubStatusNote}
                      </span>
                    )}

                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {proj.patentPortalUrl && (
                      <a
                        href={proj.patentPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verify Patent</span>
                      </a>
                    )}
                  </div>

                  {proj.githubUrl && (
                    <button
                      type="button"
                      onClick={() => copyRepoUrl(proj)}
                      title="Copy repository URL"
                      aria-label={`Copy ${proj.shortTitle} repository URL`}
                      className="p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
                    >
                      {copiedId === proj.id ? (
                        <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
