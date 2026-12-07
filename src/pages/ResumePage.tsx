import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Printer,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COURSEWORK,
  EDUCATION,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

interface ResumePageProps {
  resumePdfUrl: string | null;
  resumePdfName: string | null;
  onUploadPdf: (file: File) => void;
  onClearPdf: () => void;
  onNotify: (msg: string) => void;
}

export function ResumePage({
  resumePdfUrl,
  resumePdfName,
  onUploadPdf,
  onClearPdf,
  onNotify,
}: ResumePageProps) {
  const [viewMode, setViewMode] = useState<'sheet' | 'pdf'>(resumePdfUrl ? 'pdf' : 'sheet');
  const fileRef = useRef<HTMLInputElement>(null);

  const portfolioOrigin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '#/';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      onNotify('Please upload a PDF file (.pdf).');
      return;
    }
    onUploadPdf(file);
    setViewMode('pdf');
    e.target.value = '';
  };

  const handlePrint = () => {
    window.print();
  };

  const completedProjects = PROJECTS.filter((p) => p.status === 'Completed');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20 space-y-8">
      {/* Header & Actions */}
      <div className="no-print space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-mono text-[var(--text-muted)]">
            Last updated: {PROFILE.resumeLastUpdated} · Filename: {PROFILE.resumeFilename}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
            Resume
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Read directly in the browser, print a clean A4 PDF without signing in, or load your original PDF file to preview and download as{' '}
            <span className="font-mono text-xs text-[var(--text-main)]">
              {PROFILE.resumeFilename}
            </span>
            .
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2.5">
            {resumePdfUrl ? (
              <a
                href={resumePdfUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download / Save PDF</span>
              </button>
            )}

            {resumePdfUrl && (
              <a
                href={resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in New Tab</span>
              </a>
            )}

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print-Friendly View</span>
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="hidden"
              aria-label="Upload resume PDF preview"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              <span>{resumePdfUrl ? 'Replace PDF' : 'Upload PDF Preview'}</span>
            </button>

            {resumePdfUrl && (
              <button
                type="button"
                onClick={() => {
                  onClearPdf();
                  setViewMode('sheet');
                }}
                className="p-2.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-red-400 transition-colors"
                title="Remove uploaded PDF"
                aria-label="Remove uploaded PDF"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {resumePdfUrl && (
            <div className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'pdf'
                    ? 'bg-[var(--bg-card)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Uploaded PDF
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  viewMode === 'sheet'
                    ? 'bg-[var(--bg-card)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Structured Sheet
              </button>
            </div>
          )}
        </div>

        {/* Pending placeholders note */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-xs text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-main)]">Asset note:</span>{' '}
          {resumePdfUrl
            ? `Previewing local file "${resumePdfName}". `
            : 'No original PDF file is bundled yet — showing a print-ready interactive sheet built strictly from your verified resume text. '}
          Missing items awaiting your input: resume email address, AWS internship details (if any), Healthcare repo URL, and certificate verification URLs.
        </div>
      </div>

      {/* Uploaded PDF Viewer */}
      {resumePdfUrl && viewMode === 'pdf' ? (
        <div className="no-print rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2 font-mono truncate">
              <FileText className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              {resumePdfName ?? PROFILE.resumeFilename}
            </span>
            <a
              href={resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0"
            >
              Open fullscreen
            </a>
          </div>
          <iframe
            src={resumePdfUrl}
            title="Shashwat Chaudhary Resume PDF Preview"
            className="w-full h-[78vh] min-h-[540px] bg-white"
          />
          <div className="p-3 border-t border-[var(--border-subtle)] text-center text-xs text-[var(--text-muted)] sm:hidden">
            On mobile browsers where embedded PDF scrolling is limited,{' '}
            <a
              href={resumePdfUrl}
              download={PROFILE.resumeFilename}
              className="text-[var(--accent-primary)] underline"
            >
              download {PROFILE.resumeFilename}
            </a>{' '}
            directly.
          </div>
        </div>
      ) : (
        /* Structured Print-Ready ATS Resume Sheet */
        <article className="print-only-sheet rounded-xl border border-[var(--border-subtle)] bg-white text-[#111827] p-6 sm:p-10 shadow-sm space-y-6">
          {/* Resume Header */}
          <header className="border-b border-[#D1D5DB] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                {PROFILE.name}
              </h2>
              <div className="text-xs sm:text-sm text-[#374151] mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>{PROFILE.phone}</span>
                <span aria-hidden="true">·</span>
                <span className="italic text-[#6B7280]">[{PROFILE.emailPlaceholder}]</span>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline"
                >
                  {PROFILE.linkedinDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:underline"
                >
                  {PROFILE.githubDisplay}
                </a>
              </div>
            </div>

            <a
              href={portfolioOrigin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3F6212] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View Interactive Portfolio</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </header>

          {/* Education */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm">
                <div>
                  <span className="font-semibold text-[#0F172A]">{edu.institution}</span>
                  <div className="text-xs sm:text-[13px] text-[#374151]">
                    {edu.degree}
                    {edu.detail.includes('CGPA') ? ` · ${edu.detail}` : ''}
                  </div>
                </div>
                <div className="text-xs font-mono text-[#4B5563] tabular-nums shrink-0">
                  {edu.period}
                </div>
              </div>
            ))}
          </section>

          {/* Experience placeholder note (honest, no fabricated dates) */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Experience
            </h3>
            <p className="text-xs text-[#6B7280] italic">
              [AWS internship details placeholder — provide verified role title, dates, and accomplishments from your resume or LinkedIn to populate this section.]
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Technical Skills
            </h3>
            <div className="space-y-1 text-xs sm:text-[13px] text-[#374151] leading-relaxed">
              <div>
                <span className="font-semibold text-[#0F172A]">Programming:</span> Python, C++, C, Java, JavaScript
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Systems &amp; Core CS:</span> Linux, POSIX, X11, Process Management, Multithreading, IPC, DSA, Operating Systems, DBMS, Computer Networks
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Machine Learning &amp; AI:</span> PyTorch, Scikit-learn, XGBoost, Pandas, NumPy, Reinforcement Learning (Q-Learning, Linear Q-Learning, DQN, DDQN, MDP)
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Databases:</span> MySQL, MongoDB, Oracle SQL
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Tools &amp; Cloud:</span> Git, GitHub, Jupyter Notebook, Anaconda, AWS, Azure, Streamlit, Linux
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Web Development:</span> HTML, CSS, React, Bootstrap, D3.js
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Projects
            </h3>
            {completedProjects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    {proj.title}
                    <span className="font-normal text-xs text-[#4B5563]">
                      {' '}· {proj.technologies.slice(0, 4).join(', ')}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
                    {proj.githubUrl ? (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1D4ED8] hover:underline"
                      >
                        GitHub Repository
                      </a>
                    ) : (
                      <span className="text-[#6B7280] italic">Repo pending</span>
                    )}
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0369A1] hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                    {proj.patentPortalUrl && proj.patentNumber && (
                      <a
                        href={proj.patentPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#3F6212] hover:underline font-mono"
                      >
                        Patent {proj.patentNumber}
                      </a>
                    )}
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#374151] leading-relaxed">
                  {proj.highlights.slice(0, 4).map((hl) => (
                    <li key={hl}>{hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Relevant Coursework */}
          <section className="space-y-1">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Relevant Coursework
            </h3>
            <p className="text-xs sm:text-[13px] text-[#374151] leading-relaxed">
              {COURSEWORK.join(', ')}
            </p>
          </section>

          {/* Achievements */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Achievements and Participations
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-[#374151] leading-relaxed">
              {ACHIEVEMENTS.map((ach) => (
                <li key={ach.title}>
                  <span className="font-semibold text-[#0F172A]">{ach.title}:</span> {ach.description}
                </li>
              ))}
            </ul>
          </section>

          {/* Certifications */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Certifications
            </h3>
            <ul className="list-disc pl-5 space-y-0.5 text-xs text-[#374151]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name}>
                  <span className="font-medium text-[#0F172A]">{c.name}</span> — {c.issuer}{' '}
                  <span className="text-[#6B7280] italic">({c.statusNote})</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Interests */}
          <section className="space-y-1">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#1F2937] border-b border-[#E5E7EB] pb-1">
              Technical Interests
            </h3>
            <p className="text-xs sm:text-[13px] text-[#374151]">
              {PROFILE.technicalInterests.join(', ')}
            </p>
          </section>
        </article>
      )}
    </div>
  );
}
