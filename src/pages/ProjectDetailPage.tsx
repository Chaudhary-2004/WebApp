import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  ImagePlus,
  Maximize2,
  Share2,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { BatteryCaseStudySections } from '../components/BatteryCaseStudySections';
import { CodeBlock } from '../components/CodeBlock';
import { HospitalRLCaseStudySections } from '../components/HospitalRLCaseStudySections';
import { ArchitectureDiagram, TerminatorMiniPreview } from '../components/ProjectDiagrams';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';

interface ProjectDetailPageProps {
  project: Project;
  screenshots: string[];
  onAddScreenshot: (projectId: string, url: string) => void;
  onRemoveScreenshot: (projectId: string, index: number) => void;
  onNavigate: (hash: string) => void;
  onNotify: (msg: string) => void;
}

export function ProjectDetailPage({
  project,
  screenshots,
  onAddScreenshot,
  onRemoveScreenshot,
  onNavigate,
  onNotify,
}: ProjectDetailPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject = currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  const isInProgress = project.status === 'In progress';

  const copyText = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`Copied ${label}.`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify('Unable to copy to clipboard.');
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#/projects/${project.slug}`;
    copyText('share', url, 'shareable project link');
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAddScreenshot(project.id, reader.result);
        onNotify(`Added local screenshot preview for ${project.shortTitle}.`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20 space-y-12">
      {/* Back link + Share */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('#/projects')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to all projects</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
        >
          {copiedKey === 'share' ? (
            <>
              <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="text-[var(--accent-primary)]">Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share link</span>
            </>
          )}
        </button>
      </div>

      {/* Header */}
      <header className="space-y-5">
        <div className="text-xs font-mono text-[var(--text-muted)]">
          Project {project.index} · {project.category} ·{' '}
          <span
            className={
              isInProgress ? 'text-[var(--accent-cyan)]' : 'text-[var(--accent-primary)]'
            }
          >
            {project.status}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)] leading-tight">
          {project.title}
        </h1>

        <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {project.overview}
        </p>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <span className="inline-flex items-center px-3.5 py-2 text-xs font-mono rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)]">
              {project.githubStatusNote ?? 'Repository URL pending confirmation'}
            </span>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/10 transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Live Streamlit Demo</span>
            </a>
          )}

          {project.patentPortalUrl && (
            <div className="inline-flex flex-wrap items-center gap-2">
              <a
                href={project.patentPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[#76B900]/10 transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify Patent</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              {project.patentNumber && (
                <span className="text-xs font-mono text-[var(--text-secondary)] tabular-nums whitespace-nowrap">
                  App No. {project.patentNumber}
                </span>
              )}
            </div>
          )}

          {project.githubCloneUrl && (
            <button
              type="button"
              onClick={() =>
                copyText('clone', `git clone ${project.githubCloneUrl}`, 'git clone command')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-mono rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors whitespace-nowrap"
            >
              {copiedKey === 'clone' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Copied clone URL</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy git clone</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Clean unboxed technology line */}
        <div className="text-xs text-[var(--text-muted)] pt-1">
          <span className="font-medium text-[var(--text-secondary)]">Technologies:</span>{' '}
          {project.technologies.join(' · ')}
        </div>
      </header>

      {/* Metrics summary strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 py-6 border-t border-b border-[var(--border-subtle)]">
        {project.metricsSummary.map((m) => (
          <div key={m.label}>
            <div className="text-xs text-[var(--text-muted)]">{m.label}</div>
            <div className="mt-1 font-display text-lg font-semibold text-[var(--text-main)] tabular-nums">
              {m.value}
            </div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">{m.context}</div>
          </div>
        ))}
      </div>

      {/* In-progress transparency banner for NEXUS */}
      {isInProgress && (
        <div className="rounded-xl border border-[var(--accent-cyan)]/50 bg-[var(--bg-secondary)] p-5 space-y-2">
          <div className="text-xs font-mono text-[var(--accent-cyan)]">
            Active development notice · In progress
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            NEXUS is currently under active development. Every subsystem listed below represents planned engineering scope rather than completed or benchmarked functionality. Working results will be published here once implemented and verified.
          </p>
        </div>
      )}

      {/* Patent Verification Card (Battery SOH & RUL) */}
      {project.patentNumber && project.patentPortalUrl && (
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-[var(--accent-primary)]">
              Published Indian Patent Record
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xl font-semibold text-[var(--text-main)] tabular-nums">
                {project.patentNumber}
              </span>
              <button
                type="button"
                onClick={() =>
                  copyText('patent', project.patentNumber!, 'patent application number')
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              >
                {copiedKey === 'patent' ? (
                  <>
                    <Check className="w-3 h-3 text-[var(--accent-primary)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy No.</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Verify via the official IP India Public Search portal using application number{' '}
              <span className="font-mono">{project.patentNumber}</span> (the portal may require CAPTCHA verification).
            </p>
          </div>
          <a
            href={project.patentPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verify Patent</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Interactive Architecture Diagram */}
      <section className="space-y-4">
        <ArchitectureDiagram
          title={project.shortTitle}
          nodes={project.diagramNodes}
          edges={project.diagramEdges}
          note={project.diagramNote}
          isPlanned={isInProgress}
        />
      </section>

      {/* Project-specific interactive visual & monograph depth */}
      {project.id === 'terminator' && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            ShashyTerminal Multi-Tab Window Preview
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Interactive preview modeled on your Linux X11 ShashyTerminal window (<span className="font-mono">Ctrl+T: New | Ctrl+Tab: Next | Ctrl+W: Close</span>). Switch tabs to inspect pipelines, MultiWatch, and job control, or attach the raw PNG capture in the Screenshots section below.
          </p>
          <TerminatorMiniPreview />
        </section>
      )}

      {project.id === 'battery-soh' && <BatteryCaseStudySections project={project} />}

      {project.id === 'hospital-rl' && <HospitalRLCaseStudySections project={project} />}

      {/* Motivation + Implementation Details */}
      <section className="grid gap-10 lg:grid-cols-[0.85fr_1.45fr] pt-4">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            Motivation
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.motivation}
          </p>

          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
            <h3 className="text-xs font-mono text-[var(--accent-primary)]">
              {isInProgress ? 'Current status summary' : 'Core highlights'}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--accent-primary)] font-mono mt-0.5">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-7">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            {isInProgress ? 'Planned Roadmap' : 'Technical Implementation'}
          </h2>

          {project.implementationSections.map((sec) => (
            <div
              key={sec.heading}
              className="pb-6 border-b border-[var(--border-subtle)] last:border-b-0 space-y-2.5"
            >
              <h3 className="font-display text-base font-semibold text-[var(--text-main)]">
                {sec.heading}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {sec.body}
              </p>
              {sec.points && (
                <ul className="pt-1 space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[var(--text-muted)] font-mono">–</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {project.plannedRoadmap && (
            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {project.plannedRoadmap.map((step) => (
                <div key={step.milestone} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div className="font-display text-sm font-semibold text-[var(--text-main)]">
                    {step.milestone}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] sm:max-w-md sm:text-right">
                    {step.scope}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Code snippets */}
      {project.snippets.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            Selected Code Pattern
          </h2>
          {project.snippets.map((snippet) => (
            <CodeBlock key={snippet.title} snippet={snippet} />
          ))}
        </section>
      )}

      {/* Challenges & Future Work */}
      <section className="grid gap-8 md:grid-cols-2 pt-6 border-t border-[var(--border-subtle)]">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            Challenges &amp; Engineering Decisions
          </h2>
          <div className="space-y-4">
            {project.challenges.map((c) => (
              <div
                key={c.challenge}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2"
              >
                <div className="text-xs font-mono text-[var(--text-muted)]">Challenge</div>
                <p className="text-sm text-[var(--text-main)]">{c.challenge}</p>
                <div className="text-xs font-mono text-[var(--accent-primary)] pt-1">Decision</div>
                <p className="text-sm text-[var(--text-secondary)]">{c.decision}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
            Future Improvements
          </h2>
          <ul className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3 text-sm text-[var(--text-secondary)]">
            {project.futureWork.map((fw) => (
              <li key={fw} className="flex items-start gap-2.5">
                <span className="text-[var(--accent-primary)] font-mono mt-0.5">–</span>
                <span>{fw}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Role-Focus Emphasis & Pending Experimental Specifics */}
      {(project.roleEmphasis || project.pendingDetails) && (
        <section className="grid gap-8 lg:grid-cols-2 pt-6 border-t border-[var(--border-subtle)]">
          {project.roleEmphasis && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
                Engineering Relevance by Role
              </h2>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] divide-y divide-[var(--border-subtle)]">
                {project.roleEmphasis.map((row) => (
                  <div key={row.role} className="p-4">
                    <div className="text-xs font-mono text-[var(--accent-primary)]">
                      {row.role}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {row.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.pendingDetails && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
                Experimental Specifics Pending
              </h2>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Rather than inventing benchmark numbers or unverified hyperparameters, the following items are reserved for your exact repository outputs:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {project.pendingDetails.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--text-muted)]">[ ]</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Screenshots & Lightbox Slot */}
      <section className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--text-main)]">
              Screenshots &amp; Visual Artifacts
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Browse project captures, model plots, dashboards, and terminal views with lightbox zoom.
            </p>
          </div>
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFilePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>Attach Screenshot</span>
            </button>
          </div>
        </div>

        {screenshots.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)]/50 p-8 text-center text-xs text-[var(--text-muted)]">
            No project screenshots are available for {project.shortTitle}. Interactive architecture diagrams above are active and expandable.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {screenshots.map((src, idx) => (
              <div
                key={idx}
                className="group relative rounded-xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-cyan)]/50 hover:shadow-[0_16px_38px_-18px_rgba(54,197,240,0.55)]"
              >
                <img
                  src={src}
                  alt={`${project.shortTitle} screenshot ${idx + 1}`}
                  className="w-full h-56 object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <div className="border-t border-[var(--border-subtle)] px-3 py-2 text-[11px] font-mono text-[var(--text-muted)]">
                  {project.shortTitle} · Visual {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLightboxImage(src)}
                    className="p-1.5 rounded-md bg-black/70 text-white hover:bg-black"
                    aria-label="Open screenshot fullscreen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveScreenshot(project.id, idx)}
                    className="p-1.5 rounded-md bg-black/70 text-white hover:text-red-400"
                    aria-label="Remove screenshot"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Prev / Next navigation */}
      <nav
        aria-label="Adjacent case studies"
        className="pt-8 border-t border-[var(--border-subtle)] grid gap-4 sm:grid-cols-2"
      >
        {prevProject ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/projects/${prevProject.slug}`)}
            className="text-left p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors group"
          >
            <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Previous
            </div>
            <div className="font-display text-sm font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-primary)] mt-1">
              {prevProject.index}. {prevProject.shortTitle}
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextProject && (
          <button
            type="button"
            onClick={() => onNavigate(`#/projects/${nextProject.slug}`)}
            className="text-right p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors group"
          >
            <div className="text-xs text-[var(--text-muted)] flex items-center justify-end gap-1">
              Next <ArrowRight className="w-3 h-3" />
            </div>
            <div className="font-display text-sm font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-primary)] mt-1">
              {nextProject.index}. {nextProject.shortTitle}
            </div>
          </button>
        )}
      </nav>

      {/* Image Lightbox */}
      {lightboxImage && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />
          <div className="relative z-10 max-w-5xl w-full">
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 p-2 text-white hover:text-[#76B900]"
              aria-label="Close image"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage}
              alt={`${project.shortTitle} enlarged screenshot`}
              className="w-full max-h-[82vh] object-contain rounded-lg border border-white/15 bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
