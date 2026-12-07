import {
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { PrimaryRoute } from '../types';

interface SidebarProps {
  currentRoute: PrimaryRoute;
  collapsed: boolean;
  mobileOpen: boolean;
  theme: 'dark' | 'light';
  profilePhotoUrl: string | null;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNavigate: (hash: string) => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenTerminal: () => void;
}

const NAV_ITEMS: { id: PrimaryRoute; label: string; hash: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', hash: '#/', icon: Home },
  { id: 'projects', label: 'Projects', hash: '#/projects', icon: FolderGit2 },
  { id: 'resume', label: 'Resume', hash: '#/resume', icon: FileText },
  { id: 'contact', label: 'Contact', hash: '#/contact', icon: Mail },
];

export function Sidebar({
  currentRoute,
  collapsed,
  mobileOpen,
  theme,
  profilePhotoUrl,
  onToggleCollapse,
  onCloseMobile,
  onNavigate,
  onToggleTheme,
  onOpenSearch,
  onOpenTerminal,
}: SidebarProps) {
  const isNavActive = (id: PrimaryRoute) => {
    if (id === 'projects') {
      return currentRoute === 'projects' || currentRoute === 'project-detail';
    }
    return currentRoute === id;
  };

  const renderContent = (isMobile: boolean) => {
    const compact = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] select-none">
        {/* Identity header */}
        <div
          className={`flex items-center border-b border-[var(--border-subtle)] h-16 shrink-0 ${
            compact ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              onNavigate('#/');
              if (isMobile) onCloseMobile();
            }}
            className="flex items-center gap-3 min-w-0 text-left group"
            aria-label="Go to Home"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-center font-display font-semibold text-sm text-[var(--accent-primary)]">
              {profilePhotoUrl ? (
                <img
                  src={profilePhotoUrl}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{PROFILE.initials}</span>
              )}
            </div>
            {!compact && (
              <div className="min-w-0">
                <div className="font-display font-semibold text-sm text-[var(--text-main)] truncate group-hover:text-[var(--accent-primary)] transition-colors duration-150">
                  {PROFILE.name}
                </div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">
                  M.Tech CSE · IIT KGP
                </div>
              </div>
            )}
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Primary navigation */}
        <nav aria-label="Primary navigation" className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto">
          {!compact && (
            <div className="px-2.5 pb-2 text-[11px] font-medium text-[var(--text-muted)]">
              Navigation
            </div>
          )}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.hash);
                  if (isMobile) onCloseMobile();
                }}
                title={compact ? item.label : undefined}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                  compact ? 'justify-center px-0 py-2.5' : 'px-3 py-2.5'
                } ${
                  active
                    ? 'bg-[#76B900]/12 text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={active ? 2.1 : 1.75} />
                {!compact && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}

          {/* Quick section jumps for Home overview */}
          {!compact && (
            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-1">
              <div className="px-2.5 pb-2 text-[11px] font-medium text-[var(--text-muted)]">
                On Home
              </div>
              {[
                { label: 'About & Focus', section: 'about-section' },
                { label: 'Skills Matrix', section: 'skills-section' },
                { label: 'Education & Timeline', section: 'education-section' },
                { label: 'Achievements & Certs', section: 'achievements-section' },
              ].map((jump) => (
                <button
                  key={jump.section}
                  type="button"
                  onClick={() => {
                    onNavigate(`#/?section=${jump.section}`);
                    if (isMobile) onCloseMobile();
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-md text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors duration-150 truncate"
                >
                  {jump.label}
                </button>
              ))}
            </div>
          )}

          {/* Utilities */}
          <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] space-y-1">
            {!compact && (
              <div className="px-2.5 pb-2 text-[11px] font-medium text-[var(--text-muted)]">
                Tools
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                onOpenSearch();
                if (isMobile) onCloseMobile();
              }}
              title={compact ? 'Search (Ctrl+K)' : undefined}
              className={`w-full flex items-center rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors duration-150 ${
                compact ? 'justify-center py-2.5' : 'justify-between px-3 py-2'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4 shrink-0" />
                {!compact && <span>Search</span>}
              </span>
              {!compact && (
                <kbd className="font-mono text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)] rounded px-1.5 py-0.5">
                  Ctrl K
                </kbd>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenTerminal();
                if (isMobile) onCloseMobile();
              }}
              title={compact ? 'Interactive Terminal (`)' : undefined}
              className={`w-full flex items-center rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors duration-150 ${
                compact ? 'justify-center py-2.5' : 'justify-between px-3 py-2'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 shrink-0" />
                {!compact && <span>Terminal</span>}
              </span>
              {!compact && (
                <kbd className="font-mono text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)] rounded px-1.5 py-0.5">
                  `
                </kbd>
              )}
            </button>
          </div>
        </nav>

        {/* Bottom controls */}
        <div className="border-t border-[var(--border-subtle)] p-2.5 space-y-2 shrink-0">
          {!compact && (
            <div className="px-2.5 pt-1 text-[11px] text-[var(--text-secondary)]">
              {PROFILE.availability}
            </div>
          )}

          <div className={`flex items-center ${compact ? 'flex-col gap-1.5' : 'justify-between gap-1 px-1'}`}>
            <div className={`flex items-center ${compact ? 'flex-col gap-1' : 'gap-1'}`}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile"
                aria-label="GitHub Profile"
                className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className={`flex items-center ${compact ? 'flex-col gap-1' : 'gap-1'}`}>
              <button
                type="button"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {!isMobile && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors"
                >
                  {collapsed ? (
                    <ChevronRight className="w-4 h-4" />
                  ) : (
                    <ChevronLeft className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop persistent left sidebar */}
      <aside
        className={`no-print hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-[width] duration-200 ease-out-snappy ${
          collapsed ? 'w-[72px]' : 'w-[252px]'
        }`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-[272px] max-w-[82vw] h-full shadow-2xl">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
