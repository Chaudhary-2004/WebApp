import { ChevronRight, Menu, Search, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface BreadcrumbItem {
  label: string;
  hash?: string;
}

interface TopBarProps {
  breadcrumbs: BreadcrumbItem[];
  onNavigate: (hash: string) => void;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenTerminal: () => void;
}

export function TopBar({
  breadcrumbs,
  onNavigate,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenTerminal,
}: TopBarProps) {
  return (
    <header className="no-print sticky top-0 z-20 h-14 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 bg-[var(--bg-main)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]">
      {/* Left: mobile menu trigger + single-line breadcrumb trail */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="font-display font-medium text-[var(--text-main)] hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0 lg:hidden"
          >
            {PROFILE.name}
          </button>
          <div className="hidden lg:flex items-center gap-1.5 min-w-0">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                  )}
                  {crumb.hash && !isLast ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(crumb.hash!)}
                      className="text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-[var(--text-main)] font-medium truncate">
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Right: compact utility controls */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
          aria-label="Open global search"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden md:inline font-mono text-[10px] text-[var(--text-muted)]">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenTerminal}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md bg-[var(--accent-fill)] text-[var(--accent-ink)] hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap shrink-0"
          aria-label="Open interactive terminal"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Terminal</span>
        </button>
      </div>
    </header>
  );
}
