/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CommandSearch } from './components/CommandSearch';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Sidebar } from './components/Sidebar';
import { TopBar, type BreadcrumbItem } from './components/TopBar';
import { PROFILE, PROJECT_BY_SLUG, PROJECTS } from './data/portfolioData';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';
import type { PrimaryRoute } from './types';

interface ParsedRoute {
  route: PrimaryRoute;
  slug?: string;
  section?: string;
  rawPath: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = cleaned.split('?');
  const normalized = pathPart === '' ? '/' : pathPart.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(queryPart ?? '');
  const section = params.get('section') ?? undefined;

  if (normalized === '/' || normalized === '/home') {
    return { route: 'home', section, rawPath: normalized };
  }
  if (normalized === '/projects') {
    return { route: 'projects', rawPath: normalized };
  }
  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    if (PROJECT_BY_SLUG[slug]) {
      return { route: 'project-detail', slug, rawPath: normalized };
    }
    return { route: 'not-found', rawPath: normalized };
  }
  if (normalized === '/resume') {
    return { route: 'resume', rawPath: normalized };
  }
  if (normalized === '/contact') {
    return { route: 'contact', rawPath: normalized };
  }
  return { route: 'not-found', rawPath: normalized };
}

export default function App() {
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('sc_portfolio_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState('C');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Optional local preview state for assets Shashwat uploads in-browser
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem('sc_portfolio_photo');
    } catch {
      return null;
    }
  });
  const [resumePdfUrl, setResumePdfUrl] = useState<string | null>(null);
  const [resumePdfName, setResumePdfName] = useState<string | null>(null);
  const [projectScreenshots, setProjectScreenshots] = useState<Record<string, string[]>>(() => {
    let saved: Record<string, string[]> = {};
    try {
      const raw = localStorage.getItem('sc_portfolio_screenshots');
      saved = raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
    } catch {
      saved = {};
    }

    return PROJECTS.reduce<Record<string, string[]>>((result, project) => {
      const defaults = project.screenshots ?? [];
      const local = saved[project.id] ?? [];
      result[project.id] = Array.from(new Set([...defaults, ...local]));
      return result;
    }, {});
  });

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Sync dark/light class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sc_portfolio_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Listen for hash changes
  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Cleanup object URL on unmount/change
  useEffect(() => {
    return () => {
      if (resumePdfUrl) URL.revokeObjectURL(resumePdfUrl);
    };
  }, [resumePdfUrl]);

  // Track scroll for Back-to-Top button
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global keyboard shortcuts (Ctrl/Cmd+K for Search, ` for Terminal)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (!typing && e.key === '`' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSearchOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const parsed = useMemo(() => parseHash(hash), [hash]);
  const activeProject = parsed.slug ? PROJECT_BY_SLUG[parsed.slug] : undefined;

  // Dynamic document title & section scroll
  useEffect(() => {
    const base = `${PROFILE.name} — Software Engineer Portfolio`;
    if (parsed.route === 'projects') {
      document.title = `Projects · ${base}`;
    } else if (parsed.route === 'project-detail' && activeProject) {
      document.title = `${activeProject.shortTitle} · ${base}`;
    } else if (parsed.route === 'resume') {
      document.title = `Resume · ${base}`;
    } else if (parsed.route === 'contact') {
      document.title = `Contact · ${base}`;
    } else if (parsed.route === 'not-found') {
      document.title = `404 Not Found · ${base}`;
    } else {
      document.title = base;
    }

    if (parsed.route === 'home' && parsed.section) {
      const targetId = parsed.section;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [parsed, activeProject]);

  const navigate = useCallback((nextHash: string) => {
    if (window.location.hash === nextHash) {
      // Re-trigger section scroll if already on same hash
      const p = parseHash(nextHash);
      if (p.section) {
        document.getElementById(p.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.location.hash = nextHash;
    setHash(nextHash);
  }, []);

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    if (parsed.route === 'home') {
      return [{ label: PROFILE.name }, { label: 'Home' }];
    }
    if (parsed.route === 'projects') {
      return [{ label: PROFILE.name, hash: '#/' }, { label: 'Projects' }];
    }
    if (parsed.route === 'project-detail' && activeProject) {
      return [
        { label: PROFILE.name, hash: '#/' },
        { label: 'Projects', hash: '#/projects' },
        { label: activeProject.shortTitle },
      ];
    }
    if (parsed.route === 'resume') {
      return [{ label: PROFILE.name, hash: '#/' }, { label: 'Resume' }];
    }
    if (parsed.route === 'contact') {
      return [{ label: PROFILE.name, hash: '#/' }, { label: 'Contact' }];
    }
    return [{ label: PROFILE.name, hash: '#/' }, { label: '404' }];
  }, [parsed.route, activeProject]);

  const handleUploadPhoto = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfilePhotoUrl(reader.result);
        try {
          localStorage.setItem('sc_portfolio_photo', reader.result);
        } catch {
          // ignore quota overflow for very large photos
        }
        notify('Profile photograph loaded for preview.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearPhoto = () => {
    setProfilePhotoUrl(null);
    try {
      localStorage.removeItem('sc_portfolio_photo');
    } catch {
      // ignore
    }
    notify('Profile photograph preview removed.');
  };

  const handleUploadPdf = (file: File) => {
    if (resumePdfUrl) URL.revokeObjectURL(resumePdfUrl);
    const url = URL.createObjectURL(file);
    setResumePdfUrl(url);
    setResumePdfName(file.name);
    notify(`Loaded "${file.name}" for live PDF preview.`);
  };

  const handleClearPdf = () => {
    if (resumePdfUrl) URL.revokeObjectURL(resumePdfUrl);
    setResumePdfUrl(null);
    setResumePdfName(null);
    notify('Removed local PDF preview.');
  };

  const handleAddScreenshot = (projectId: string, dataUrl: string) => {
    setProjectScreenshots((prev) => {
      const next = {
        ...prev,
        [projectId]: [...(prev[projectId] ?? []), dataUrl],
      };
      try {
        localStorage.setItem('sc_portfolio_screenshots', JSON.stringify(next));
      } catch {
        // ignore storage quota overflow for large PNGs
      }
      return next;
    });
  };

  const handleRemoveScreenshot = (projectId: string, index: number) => {
    setProjectScreenshots((prev) => {
      const next = {
        ...prev,
        [projectId]: (prev[projectId] ?? []).filter((_, i) => i !== index),
      };
      try {
        localStorage.setItem('sc_portfolio_screenshots', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent-fill)] focus:text-[var(--accent-ink)] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Sidebar
        currentRoute={parsed.route}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        theme={theme}
        profilePhotoUrl={profilePhotoUrl}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={navigate}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-[padding-left] duration-200 ease-out-snappy ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[252px]'
        }`}
      >
        <TopBar
          breadcrumbs={breadcrumbs}
          onNavigate={navigate}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main id="main-content" className="flex-1 min-w-0">
          {parsed.route === 'home' && (
            <HomePage
              theme={theme}
              profilePhotoUrl={profilePhotoUrl}
              terminatorScreenshot={projectScreenshots['terminator']?.[0] ?? null}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              onUploadPhoto={handleUploadPhoto}
              onClearPhoto={handleClearPhoto}
              onNavigate={navigate}
              onOpenTerminal={() => setTerminalOpen(true)}
              onNotify={notify}
            />
          )}

          {parsed.route === 'projects' && (
            <ProjectsPage onNavigate={navigate} onNotify={notify} />
          )}

          {parsed.route === 'project-detail' && activeProject && (
            <ProjectDetailPage
              project={activeProject}
              screenshots={projectScreenshots[activeProject.id] ?? []}
              onAddScreenshot={handleAddScreenshot}
              onRemoveScreenshot={handleRemoveScreenshot}
              onNavigate={navigate}
              onNotify={notify}
            />
          )}

          {parsed.route === 'resume' && (
            <ResumePage
              resumePdfUrl={resumePdfUrl}
              resumePdfName={resumePdfName}
              onUploadPdf={handleUploadPdf}
              onClearPdf={handleClearPdf}
              onNotify={notify}
            />
          )}

          {parsed.route === 'contact' && (
            <ContactPage onNavigate={navigate} onNotify={notify} />
          )}

          {parsed.route === 'not-found' && (
            <NotFoundPage path={parsed.rawPath} onNavigate={navigate} />
          )}
        </main>

        {/* Quiet clean footer */}
        <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div>
              © 2026 {PROFILE.name} · M.Tech CSE, IIT Kharagpur
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <button
                type="button"
                onClick={() => navigate('#/')}
                className="hover:text-[var(--text-main)] transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate('#/projects')}
                className="hover:text-[var(--text-main)] transition-colors"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => navigate('#/resume')}
                className="hover:text-[var(--text-main)] transition-colors"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => navigate('#/contact')}
                className="hover:text-[var(--text-main)] transition-colors"
              >
                Contact
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-main)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-main)] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Back to top */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className="no-print fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] shadow-lg transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-main)] shadow-xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      {/* Command Search Palette */}
      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onSelectSkill={setSelectedSkill}
      />

      {/* Interactive Terminal Drawer */}
      <InteractiveTerminal
        open={terminalOpen}
        theme={theme}
        onClose={() => setTerminalOpen(false)}
        onNavigate={navigate}
        onSetTheme={setTheme}
      />
    </div>
  );
}
