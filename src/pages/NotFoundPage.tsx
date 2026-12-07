import { ArrowLeft, FolderGit2, Home } from 'lucide-react';

interface NotFoundPageProps {
  path: string;
  onNavigate: (hash: string) => void;
}

export function NotFoundPage({ path, onNavigate }: NotFoundPageProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-6">
      <div className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
        Error 404 · Route not found
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-main)]">
        That page does not exist.
      </h1>
      <p className="text-sm text-[var(--text-secondary)]">
        No portfolio route matched{' '}
        <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-main)]">
          {path || '/'}
        </code>
        . Return to Home or inspect the project case studies.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('#/projects')}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Browse Projects</span>
        </button>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-main)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go Back</span>
        </button>
      </div>
    </div>
  );
}
