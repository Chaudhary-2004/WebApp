import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-react';
import { NetworkBackdrop } from '../components/NetworkBackdrop';
import {
  EngineeringRelationshipMap,
  TerminatorMiniPreview,
} from '../components/ProjectDiagrams';
import {
  ACHIEVEMENTS,
  CAREER_TIMELINE,
  CERTIFICATIONS,
  COURSEWORK,
  EDUCATION,
  PROFILE,
  PROJECT_BY_ID,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface HomePageProps {
  theme: 'dark' | 'light';
  profilePhotoUrl: string | null;
  terminatorScreenshot?: string | null;
  selectedSkill: string;
  onSelectSkill: (skill: string) => void;
  onUploadPhoto: (file: File) => void;
  onClearPhoto: () => void;
  onNavigate: (hash: string) => void;
  onOpenTerminal: () => void;
  onNotify: (msg: string) => void;
}

export function HomePage({
  theme,
  profilePhotoUrl,
  terminatorScreenshot,
  selectedSkill,
  onSelectSkill,
  onUploadPhoto,
  onClearPhoto,
  onNavigate,
  onOpenTerminal,
  onNotify,
}: HomePageProps) {
  const [skillsView, setSkillsView] = useState<'matrix' | 'map'>('matrix');
  const photoInputRef = useRef<HTMLInputElement>(null);

  const terminator = PROJECT_BY_ID['terminator'];
  const battery = PROJECT_BY_ID['battery-soh'];
  const hospital = PROJECT_BY_ID['hospital-rl'];
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  const selectedSkillEntry = useMemo(() => {
    for (const group of SKILL_GROUPS) {
      const found = group.skills.find((s) => s.name === selectedSkill);
      if (found) return { ...found, category: group.category };
    }
    return null;
  }, [selectedSkill]);

  const matchingProjects = useMemo(() => {
    if (!selectedSkillEntry) return [];
    return selectedSkillEntry.projectIds
      .map((id) => PROJECT_BY_ID[id])
      .filter(Boolean);
  }, [selectedSkillEntry]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    onUploadPhoto(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-20 pb-20">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45">
        <NetworkBackdrop theme={theme} />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid gap-8 lg:grid-cols-[1.55fr_0.95fr] items-stretch">
            {/* Left column: primary typography */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                {PROFILE.name}
                <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">·</span>
                <span className="text-[var(--accent-primary)]">IIT Kharagpur</span>
                <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">·</span>
                <span>M.Tech CSE</span>
              </div>

              <h1 className="font-display font-bold tracking-tight text-[var(--text-main)] text-[clamp(2.15rem,4.2vw,3.55rem)] leading-[1.08] max-w-2xl">
                {PROFILE.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
                {PROFILE.heroIntro}
              </p>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('#/projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('#/resume')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)] transition-colors duration-150 whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('#/contact')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors duration-150 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </button>
              </div>

              {/* Clean external text links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[var(--text-secondary)]">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com/Chaudhary-2004</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-main)] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>linkedin.com/in/shashwatchaudhary2004</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Launch interactive shell</span>
                </button>
              </div>
            </div>

            {/* Right column: Portrait placeholder / uploaded real photograph */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[260px] lg:min-h-[300px] bg-[var(--bg-main)] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {profilePhotoUrl ? (
                  <img
                    src={profilePhotoUrl}
                    alt={`${PROFILE.name} portrait`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className="w-24 h-24 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] flex items-center justify-center font-display text-3xl font-semibold text-[var(--accent-primary)] tracking-tight"
                    >
                      {PROFILE.initials}
                    </div>
                    <div className="mt-4 text-sm font-display font-medium text-[var(--text-main)]">
                      Professional Photograph Slot
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)] max-w-[26ch] leading-relaxed">
                      Placeholder reserved for your real headshot. Upload locally to preview right now.
                    </p>
                  </>
                )}
              </div>

              <div className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between gap-2">
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  {profilePhotoUrl ? 'Local preview active' : 'No headshot uploaded yet'}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                    aria-label="Upload professional photograph preview"
                  />
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors whitespace-nowrap"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{profilePhotoUrl ? 'Replace' : 'Upload Photo'}</span>
                  </button>
                  {profilePhotoUrl && (
                    <button
                      type="button"
                      onClick={onClearPhoto}
                      className="p-1.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-red-400 transition-colors"
                      aria-label="Remove preview photo"
                      title="Remove preview photo"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Highlights Strip below Hero split */}
          <div className="mt-10 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs text-[var(--text-muted)]">Postgraduate</div>
              <div className="mt-1 font-display text-lg font-semibold text-[var(--text-main)]">
                IIT Kharagpur
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-0.5 tabular-nums">
                M.Tech CSE · 2026 – Present
              </div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Undergraduate</div>
              <div className="mt-1 font-display text-lg font-semibold text-[var(--text-main)] tabular-nums">
                9.07 CGPA
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-0.5 tabular-nums">
                B.Tech CSE · VIT Vellore (2022–2026)
              </div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Published Patent</div>
              <div className="mt-1 font-mono text-base sm:text-lg font-semibold text-[var(--accent-primary)] tabular-nums">
                202641073777
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                Battery SOH &amp; RUL · IP India
              </div>
            </div>
            <div>
              <div className="text-xs text-[var(--text-muted)]">Engineering Projects</div>
              <div className="mt-1 font-display text-lg font-semibold text-[var(--text-main)] tabular-nums">
                6 Case Studies
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                5 completed · 1 in progress
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-main)]">
              Featured Projects
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
              Selected case studies spanning POSIX systems programming, patent-published deep learning, and reinforcement learning simulation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('#/projects')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>View all 6 projects &amp; compare</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Flagship #1: Terminator */}
        <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7 transition-colors duration-150 hover:border-[var(--border-strong)]">
          <div className="grid gap-7 lg:grid-cols-[1.15fr_1fr] items-center">
            <div className="space-y-4">
              <div className="text-xs text-[var(--text-muted)] font-mono">
                {terminator.index} · Flagship Systems Project · {terminator.technologies.slice(0, 4).join(' · ')}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
                {terminator.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {terminator.summary}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                {terminator.highlights.slice(0, 4).map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="text-[var(--accent-primary)] font-mono mt-0.5">–</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`#/projects/${terminator.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {terminator.githubUrl && (
                  <a
                    href={terminator.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)] transition-colors whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                )}
              </div>
            </div>

            <div>
              {terminatorScreenshot ? (
                <figure className="rounded-xl border border-[var(--border-subtle)] overflow-hidden bg-black">
                  <img
                    src={terminatorScreenshot}
                    alt="ShashyTerminal running on Linux X11"
                    className="w-full h-auto object-cover"
                  />
                  <figcaption className="px-3 py-2 text-[11px] font-mono text-[var(--text-muted)] bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]">
                    ShashyTerminal desktop capture
                  </figcaption>
                </figure>
              ) : (
                <TerminatorMiniPreview />
              )}
            </div>
          </div>
        </article>

        {/* Flagship #2: Battery SOH & RUL Prediction (Predictive Analytics identity) */}
        <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7 transition-colors duration-150 hover:border-[var(--border-strong)]">
          <div className="grid gap-7 lg:grid-cols-[1fr_1.15fr] items-center">
            <div className="order-2 lg:order-1">
              <figure className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07111f] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-cyan)]/60 hover:shadow-[0_16px_44px_-18px_rgba(54,197,240,0.5)]">
                <img
                  src={battery.screenshots?.[0]}
                  alt="Battery SOH and RUL analytics dashboard"
                  className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
                <figcaption className="border-t border-white/10 px-3 py-2 text-[11px] font-mono text-slate-300">
                  Battery SOH &amp; RUL · Model performance dashboard
                </figcaption>
              </figure>
            </div>

            <div className="order-1 lg:order-2 space-y-4">
              <div className="text-xs text-[var(--text-muted)] font-mono">
                {battery.index} · Machine Learning &amp; Predictive Analytics · PyTorch · TDAN · XGBoost · RF
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
                {battery.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {battery.summary}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                {battery.highlights.slice(0, 4).map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="text-[var(--accent-primary)] font-mono mt-0.5">–</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`#/projects/${battery.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {battery.githubUrl && (
                  <a
                    href={battery.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)] transition-colors whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                )}
                {battery.patentPortalUrl && (
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <a
                      href={battery.patentPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--accent-primary)] text-[var(--accent-primary)] hover:bg-[#76B900]/10 transition-colors whitespace-nowrap"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verify Patent</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    {battery.patentNumber && (
                      <span className="text-xs font-mono text-[var(--text-secondary)] tabular-nums whitespace-nowrap">
                        App No. {battery.patentNumber}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>

        {/* Flagship #3: Reinforcement Learning Based Hospital Scheduling System (Optimization identity) */}
        <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-7 transition-colors duration-150 hover:border-[var(--border-strong)]">
          <div className="grid gap-7 lg:grid-cols-[1.15fr_1fr] items-center">
            <div className="space-y-4">
              <div className="text-xs text-[var(--text-muted)] font-mono">
                {hospital.index} · Reinforcement Learning &amp; Optimization · MDP · DQN · DDQN · Streamlit
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
                {hospital.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {hospital.summary}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                {hospital.highlights.slice(0, 4).map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="text-[var(--accent-cyan)] font-mono mt-0.5">–</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`#/projects/${hospital.slug}`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                {hospital.githubUrl && (
                  <a
                    href={hospital.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)] transition-colors whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </a>
                )}
                {hospital.liveDemoUrl && (
                  <a
                    href={hospital.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/10 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <figure className="group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07111f] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-cyan)]/60 hover:shadow-[0_16px_44px_-18px_rgba(54,197,240,0.5)]">
                <img
                  src={hospital.screenshots?.[0]}
                  alt="Reinforcement learning training and evaluation dashboard"
                  className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
                <figcaption className="border-t border-white/10 px-3 py-2 text-[11px] font-mono text-slate-300">
                  Hospital Scheduling RL · Agent training dashboard
                </figcaption>
              </figure>
            </div>
          </div>
        </article>

        {/* Compact list for projects 04, 05, 06 */}
        <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {otherProjects.map((proj) => (
            <div
              key={proj.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {proj.index}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                    className="font-display font-semibold text-base text-[var(--text-main)] hover:text-[var(--accent-primary)] transition-colors text-left"
                  >
                    {proj.title}
                  </button>
                  {proj.status === 'In progress' && (
                    <span className="text-xs font-mono text-[var(--accent-cyan)]">
                      · In progress
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  {proj.category} · {proj.technologies.slice(0, 4).join(', ')}
                  {proj.githubStatusNote ? ` · ${proj.githubStatusNote}` : ''}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                  className="text-xs font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SKILLS MATRIX */}
      <section
        id="skills-section"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6 scroll-mt-20"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-main)]">
              Technical Skills &amp; Project Mapping
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-2xl">
              Organized by engineering domain rather than arbitrary percentage bars. Select any skill to inspect the projects where it is applied.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <button
              type="button"
              onClick={() => setSkillsView('matrix')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                skillsView === 'matrix'
                  ? 'bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              Skill Groups
            </button>
            <button
              type="button"
              onClick={() => setSkillsView('map')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                skillsView === 'map'
                  ? 'bg-[var(--accent-fill)] text-[var(--accent-ink)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              Relationship Map
            </button>
          </div>
        </div>

        {skillsView === 'matrix' ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-3"
                >
                  <h3 className="font-display text-sm font-semibold text-[var(--text-main)]">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const active = selectedSkill === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => onSelectSkill(skill.name)}
                          aria-pressed={active}
                          className={`px-2.5 py-1 text-xs rounded-md border transition-colors duration-150 whitespace-nowrap ${
                            active
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-fill)] text-[var(--accent-ink)] font-semibold'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Associated projects bar */}
            {selectedSkillEntry && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div>
                    <span className="text-xs font-mono text-[var(--accent-primary)]">
                      {selectedSkillEntry.category}
                    </span>
                    <h4 className="font-display text-base font-semibold text-[var(--text-main)] mt-0.5">
                      Projects using {selectedSkillEntry.name}
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                    {matchingProjects.length}{' '}
                    {matchingProjects.length === 1 ? 'project' : 'projects'}
                  </span>
                </div>

                {matchingProjects.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 pt-4">
                    {matchingProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onNavigate(`#/projects/${proj.slug}`)}
                        className="text-left p-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)] transition-colors group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {proj.shortTitle}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0" />
                        </div>
                        <div className="text-xs text-[var(--text-muted)] mt-1">
                          {proj.category} · {proj.status}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="pt-3 text-sm text-[var(--text-secondary)]">
                    {selectedSkillEntry.note
                      ? `${selectedSkillEntry.name} — ${selectedSkillEntry.note}. Not yet tagged to a standalone case study above.`
                      : `Part of Shashwat's core technical toolkit; dedicated coursework and practical exercises.`}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <EngineeringRelationshipMap
            onOpenProject={(slug) => onNavigate(`#/projects/${slug}`)}
          />
        )}
      </section>

      {/* ABOUT & EDUCATION */}
      <section
        id="about-section"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 border-t border-[var(--border-subtle)] scroll-mt-20"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* About & Personal */}
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-main)]">
                About &amp; Engineering Focus
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                {PROFILE.aboutSummary}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <h3 className="text-xs font-mono text-[var(--accent-primary)] mb-2">
                Technical interests
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {PROFILE.technicalInterests.join(' · ')}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <h3 className="text-xs font-mono text-[var(--text-muted)] mb-2">
                Beyond the keyboard
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {PROFILE.personalNote}
              </p>
            </div>
          </div>

          {/* Education Timeline */}
          <div id="education-section" className="space-y-6 scroll-mt-20">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-main)]">
              Education
            </h2>

            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] flex items-center justify-center font-mono text-[11px] font-semibold text-[var(--accent-primary)] shrink-0">
                        {edu.shortCode}
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[var(--text-main)]">
                          {edu.institution}
                        </h3>
                        <div className="text-sm text-[var(--text-secondary)] mt-0.5">
                          {edu.degree}
                        </div>
                      </div>
                    </div>
                    <div className="text-left sm:text-right text-xs font-mono tabular-nums">
                      <div className="text-[var(--text-main)]">{edu.period}</div>
                      <div className="text-[var(--accent-primary)] mt-0.5">{edu.detail}</div>
                    </div>
                  </div>
                  <ul className="mt-3.5 pt-3 border-t border-[var(--border-subtle)] space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[var(--text-muted)] font-mono">–</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="text-xs font-mono text-[var(--text-muted)] mb-2">
                Relevant coursework
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {COURSEWORK.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS, TIMELINE & CERTIFICATIONS */}
      <section
        id="achievements-section"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 border-t border-[var(--border-subtle)] space-y-10 scroll-mt-20"
      >
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-main)]">
              Achievements &amp; Hackathons
            </h2>
            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="py-4">
                  <div className="text-xs font-mono text-[var(--text-muted)]">
                    {item.context}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[var(--text-main)] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-main)]">
              Milestones
            </h2>
            <ol className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
              {CAREER_TIMELINE.map((ev) => (
                <li key={`${ev.date}-${ev.title}`} className="flex items-start gap-4">
                  <span className="w-24 shrink-0 text-xs font-mono tabular-nums text-[var(--accent-primary)] pt-0.5">
                    {ev.date}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--text-main)]">
                      {ev.title}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {ev.org} · {ev.type}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-semibold text-[var(--text-main)]">
            Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md border border-[var(--border-strong)] bg-[var(--bg-secondary)] flex items-center justify-center font-mono text-[11px] font-semibold text-[var(--accent-primary)] shrink-0">
                    {cert.issuerCode}
                  </div>
                  <div>
                    <div className="text-sm font-display font-semibold text-[var(--text-main)] leading-snug">
                      {cert.name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {cert.issuer}
                    </div>
                  </div>
                </div>
                <div className="pt-2.5 border-t border-[var(--border-subtle)] text-xs">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[var(--text-muted)] font-mono">
                      {cert.statusNote}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
              Interested in working together?
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Available for Software Development Engineer internships and full-time roles across systems, backend, cloud, and applied AI/ML.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('#/contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/resume')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
            >
              <span>View Resume</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
