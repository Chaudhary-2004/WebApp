import { useMemo, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ArchitectureEdge, ArchitectureNode } from '../types';

interface ArchitectureDiagramProps {
  title: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  note: string;
  isPlanned?: boolean;
}

export function ArchitectureDiagram({
  title,
  nodes,
  edges,
  note,
  isPlanned = false,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? nodes[0],
    [nodes, selectedId],
  );

  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes],
  );

  const maxX = Math.max(...nodes.map((n) => n.x + n.width), 680) + 24;
  const maxY = Math.max(...nodes.map((n) => n.y + n.height), 240) + 28;

  const getLayerStroke = (layer: ArchitectureNode['layer'], isSelected: boolean) => {
    if (isSelected) return 'var(--accent-primary)';
    switch (layer) {
      case 'interface':
        return 'var(--accent-cyan)';
      case 'core':
        return 'var(--accent-primary)';
      case 'runtime':
        return 'var(--border-strong)';
      case 'output':
        return 'var(--accent-cyan)';
    }
  };

  const renderSvg = (compact: boolean) => (
    <svg
      viewBox={`0 0 ${maxX} ${maxY}`}
      className={`w-full h-auto block ${compact ? 'max-h-[340px]' : 'max-h-[62vh]'}`}
      role="img"
      aria-label={`${title} architecture diagram`}
    >
      <defs>
        <pattern
          id={`grid-${title.replace(/\s+/g, '-')}-${compact ? 'c' : 'f'}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.6"
            strokeOpacity="0.45"
          />
        </pattern>
        <marker
          id={`arrow-${compact ? 'c' : 'f'}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id={`arrow-active-${compact ? 'c' : 'f'}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent-primary)" />
        </marker>
      </defs>

      <rect
        x="0"
        y="0"
        width={maxX}
        height={maxY}
        rx="8"
        fill="var(--bg-main)"
      />
      <rect
        x="0"
        y="0"
        width={maxX}
        height={maxY}
        rx="8"
        fill={`url(#grid-${title.replace(/\s+/g, '-')}-${compact ? 'c' : 'f'})`}
      />

      {/* Edges */}
      {edges.map((edge, idx) => {
        const from = nodeMap[edge.from];
        const to = nodeMap[edge.to];
        if (!from || !to) return null;

        const isConnected = edge.from === selectedId || edge.to === selectedId;
        const fromCx = from.x + from.width / 2;
        const fromCy = from.y + from.height / 2;
        const toCx = to.x + to.width / 2;
        const toCy = to.y + to.height / 2;

        let x1 = fromCx;
        let y1 = fromCy;
        let x2 = toCx;
        let y2 = toCy;

        if (Math.abs(toCx - fromCx) > Math.abs(toCy - fromCy)) {
          if (toCx > fromCx) {
            x1 = from.x + from.width;
            x2 = to.x;
          } else {
            x1 = from.x;
            x2 = to.x + to.width;
          }
          // Offset bidirectional edges vertically
          const reverseExists = edges.some(
            (e) => e.from === edge.to && e.to === edge.from,
          );
          if (reverseExists) {
            const offset = toCx > fromCx ? -12 : 12;
            y1 += offset;
            y2 += offset;
          }
        } else {
          if (toCy > fromCy) {
            y1 = from.y + from.height;
            y2 = to.y;
          } else {
            y1 = from.y;
            y2 = to.y + to.height;
          }
        }

        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;

        return (
          <g key={`${edge.from}-${edge.to}-${idx}`}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isConnected ? 'var(--accent-primary)' : 'var(--border-strong)'}
              strokeWidth={isConnected ? 1.8 : 1.2}
              strokeDasharray={isPlanned ? '5 4' : undefined}
              markerEnd={`url(#${isConnected ? 'arrow-active' : 'arrow'}-${compact ? 'c' : 'f'})`}
            />
            {edge.label && (
              <g>
                <rect
                  x={midX - edge.label.length * 3.1 - 5}
                  y={midY - 8}
                  width={edge.label.length * 6.2 + 10}
                  height={16}
                  rx="3"
                  fill="var(--bg-secondary)"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.7"
                />
                <text
                  x={midX}
                  y={midY + 3.2}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isConnected ? 'var(--accent-primary)' : 'var(--text-muted)'}
                >
                  {edge.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => {
        const isSelected = node.id === selectedId;
        const stroke = getLayerStroke(node.layer, isSelected);
        return (
          <g
            key={node.id}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${node.label}`}
            onClick={() => setSelectedId(node.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedId(node.id);
              }
            }}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.width}
              height={node.height}
              rx="8"
              fill={isSelected ? 'var(--bg-card-hover)' : 'var(--bg-card)'}
              stroke={stroke}
              strokeWidth={isSelected ? 2 : 1.2}
              strokeDasharray={isPlanned ? '5 3' : undefined}
            />
            <text
              x={node.x + node.width / 2}
              y={node.y + node.height / 2 - 5}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Outfit, sans-serif"
              fill="var(--text-main)"
            >
              {node.label}
            </text>
            <text
              x={node.x + node.width / 2}
              y={node.y + node.height / 2 + 14}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fill={isSelected ? 'var(--accent-primary)' : 'var(--text-muted)'}
            >
              {node.sublabel}
            </text>
          </g>
        );
      })}
    </svg>
  );

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-[var(--border-subtle)]">
        <div className="min-w-0">
          <div className="text-sm font-display font-semibold text-[var(--text-main)] truncate">
            {isPlanned ? 'Planned System Architecture' : 'Interactive System Architecture'}
          </div>
          <p className="text-xs text-[var(--text-muted)] truncate">{note}</p>
        </div>
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors whitespace-nowrap shrink-0"
          aria-label="Expand architecture diagram in fullscreen lightbox"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Expand</span>
        </button>
      </div>

      <div className="p-3 sm:p-4 overflow-x-auto">{renderSvg(true)}</div>

      {selectedNode && (
        <div className="px-4 sm:px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-main)]/45 grid gap-3 md:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="text-xs font-mono text-[var(--accent-primary)] mb-1">
              Selected block · {selectedNode.layer}
            </div>
            <div className="text-sm font-display font-semibold text-[var(--text-main)]">
              {selectedNode.label}
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
              {selectedNode.description}
            </p>
          </div>
          <div className="md:border-l md:border-[var(--border-subtle)] md:pl-4">
            <div className="text-xs text-[var(--text-muted)] mb-1.5">Key responsibilities</div>
            <ul className="space-y-1 text-xs font-mono text-[var(--text-secondary)]">
              {selectedNode.details.map((item) => (
                <li key={item}>– {item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {lightboxOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} expanded architecture diagram`}
        >
          <button
            type="button"
            aria-label="Close diagram lightbox"
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-5xl rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)]">
              <div>
                <h4 className="text-base font-display font-semibold text-[var(--text-main)]">
                  {title} — Architecture
                </h4>
                <p className="text-xs text-[var(--text-muted)]">{note}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">{renderSvg(false)}</div>
            {selectedNode && (
              <div className="px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-main)]/50 text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-main)]">{selectedNode.label}:</span>{' '}
                {selectedNode.description}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface MapNode {
  id: string;
  label: string;
  kind: 'tech' | 'project';
  x: number;
  y: number;
  projectSlug?: string;
}

const MAP_TECH_NODES: { id: string; label: string; x: number; y: number; projectIds: string[] }[] = [
  { id: 't-c', label: 'C / POSIX', x: 96, y: 42, projectIds: ['terminator'] },
  { id: 't-x11', label: 'X11 / Linux', x: 96, y: 98, projectIds: ['terminator', 'nexus'] },
  { id: 't-ipc', label: 'IPC & Concurrency', x: 96, y: 154, projectIds: ['terminator', 'nexus'] },
  { id: 't-py', label: 'Python', x: 96, y: 210, projectIds: ['battery-soh', 'hospital-rl', 'healthcare-ml', 'voice-assistant', 'nexus'] },
  { id: 't-torch', label: 'PyTorch', x: 96, y: 266, projectIds: ['battery-soh', 'hospital-rl'] },
  { id: 't-ml', label: 'Scikit-learn / XGB', x: 96, y: 322, projectIds: ['battery-soh', 'healthcare-ml'] },
  { id: 't-rl', label: 'MDP / DQN / DDQN', x: 96, y: 378, projectIds: ['hospital-rl'] },
];

export function EngineeringRelationshipMap({
  onOpenProject,
}: {
  onOpenProject: (slug: string) => void;
}) {
  const [activeNodeId, setActiveNodeId] = useState<string>('t-py');

  const projectNodes: MapNode[] = PROJECTS.map((p, idx) => ({
    id: p.id,
    label: p.shortTitle,
    kind: 'project',
    x: 540,
    y: 52 + idx * 62,
    projectSlug: p.slug,
  }));

  const edges = useMemo(() => {
    const list: { from: string; to: string }[] = [];
    for (const tech of MAP_TECH_NODES) {
      for (const pid of tech.projectIds) {
        list.push({ from: tech.id, to: pid });
      }
    }
    return list;
  }, []);

  const relatedProjects = useMemo(() => {
    const tech = MAP_TECH_NODES.find((t) => t.id === activeNodeId);
    if (tech) {
      return PROJECTS.filter((p) => tech.projectIds.includes(p.id));
    }
    const proj = PROJECTS.find((p) => p.id === activeNodeId);
    return proj ? [proj] : [];
  }, [activeNodeId]);

  const activeLabel = useMemo(() => {
    const tech = MAP_TECH_NODES.find((t) => t.id === activeNodeId);
    if (tech) return tech.label;
    return PROJECTS.find((p) => p.id === activeNodeId)?.title ?? '';
  }, [activeNodeId]);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="p-4 overflow-x-auto border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
          <svg
            viewBox="0 0 680 420"
            className="w-full h-auto min-w-[480px]"
            role="img"
            aria-label="Interactive engineering relationship map connecting technologies to projects"
          >
            <text
              x="96"
              y="18"
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              fill="var(--text-muted)"
            >
              Technologies & Concepts
            </text>
            <text
              x="540"
              y="18"
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              fill="var(--text-muted)"
            >
              Projects
            </text>

            {/* Curved links */}
            {edges.map((e) => {
              const t = MAP_TECH_NODES.find((n) => n.id === e.from)!;
              const p = projectNodes.find((n) => n.id === e.to)!;
              const highlighted = activeNodeId === e.from || activeNodeId === e.to;
              const x1 = t.x + 82;
              const y1 = t.y;
              const x2 = p.x - 102;
              const y2 = p.y;
              const c1x = x1 + 115;
              const c2x = x2 - 115;

              return (
                <path
                  key={`${e.from}-${e.to}`}
                  d={`M ${x1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={highlighted ? 'var(--accent-primary)' : 'var(--border-subtle)'}
                  strokeWidth={highlighted ? 2 : 1}
                  strokeOpacity={highlighted ? 0.95 : 0.45}
                />
              );
            })}

            {/* Tech nodes */}
            {MAP_TECH_NODES.map((t) => {
              const isSelected = activeNodeId === t.id;
              const isConnected = edges.some(
                (e) => e.from === t.id && e.to === activeNodeId,
              );
              return (
                <g
                  key={t.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveNodeId(t.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNodeId(t.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={t.x - 82}
                    y={t.y - 18}
                    width={164}
                    height={36}
                    rx="6"
                    fill={
                      isSelected
                        ? 'var(--accent-fill)'
                        : isConnected
                        ? 'var(--bg-card-hover)'
                        : 'var(--bg-card)'
                    }
                    stroke={
                      isSelected || isConnected
                        ? 'var(--accent-primary)'
                        : 'var(--border-subtle)'
                    }
                    strokeWidth={isSelected ? 1.8 : 1.1}
                  />
                  <text
                    x={t.x}
                    y={t.y + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight={isSelected ? '600' : '500'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fill={isSelected ? 'var(--accent-ink)' : 'var(--text-main)'}
                  >
                    {t.label}
                  </text>
                </g>
              );
            })}

            {/* Project nodes */}
            {projectNodes.map((p) => {
              const proj = PROJECTS.find((item) => item.id === p.id)!;
              const isSelected = activeNodeId === p.id;
              const isConnected = edges.some(
                (e) => e.to === p.id && e.from === activeNodeId,
              );
              return (
                <g
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveNodeId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNodeId(p.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={p.x - 102}
                    y={p.y - 20}
                    width={204}
                    height={40}
                    rx="6"
                    fill={
                      isSelected
                        ? 'var(--accent-fill)'
                        : isConnected
                        ? 'var(--bg-card-hover)'
                        : 'var(--bg-card)'
                    }
                    stroke={
                      isSelected || isConnected
                        ? 'var(--accent-cyan)'
                        : 'var(--border-subtle)'
                    }
                    strokeDasharray={proj.status === 'In progress' ? '4 3' : undefined}
                    strokeWidth={isSelected ? 1.8 : 1.1}
                  />
                  <text
                    x={p.x}
                    y={p.y + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight={isSelected ? '600' : '500'}
                    fontFamily="Outfit, sans-serif"
                    fill={isSelected ? 'var(--accent-ink)' : 'var(--text-main)'}
                  >
                    {proj.index}. {p.label}
                    {proj.status === 'In progress' ? ' *' : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="p-5 flex flex-col justify-between gap-4 bg-[var(--bg-main)]/35">
          <div>
            <div className="text-xs font-mono text-[var(--accent-primary)]">Selected node</div>
            <h4 className="text-base font-display font-semibold text-[var(--text-main)] mt-1">
              {activeLabel}
            </h4>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Select any technology or project node to inspect direct associations.
            </p>

            <div className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {relatedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onOpenProject(proj.slug)}
                  className="w-full py-3 flex items-start justify-between gap-3 text-left group"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {proj.shortTitle}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      {proj.category} · {proj.status}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[var(--text-muted)]">
            * NEXUS is currently in progress; links reflect planned roadmap areas.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TerminatorMiniPreview() {
  const [tab, setTab] = useState<'launch' | 'pipeline' | 'multiwatch' | 'jobs'>('launch');

  return (
    <div className="rounded-xl border border-[#303A44] overflow-hidden shadow-sm bg-[#000000]">
      {/* Authentic Ubuntu GNOME-style ShashyTerminal title bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#ECEEEF] text-[#22262A] border-b border-[#C6CCD2] select-none">
        <div className="w-14" aria-hidden="true" />
        <div className="text-xs font-sans font-semibold tracking-tight">
          ShashyTerminal
        </div>
        <div className="flex items-center gap-1.5 w-14 justify-end" aria-hidden="true">
          <span className="w-4 h-4 rounded-full bg-[#DADDE0] text-[#3B4045] text-[9px] flex items-center justify-center leading-none">
            –
          </span>
          <span className="w-4 h-4 rounded-full bg-[#DADDE0] text-[#3B4045] text-[8px] flex items-center justify-center leading-none">
            □
          </span>
          <span className="w-4 h-4 rounded-full bg-[#DADDE0] text-[#3B4045] text-[9px] flex items-center justify-center leading-none">
            ×
          </span>
        </div>
      </div>

      {/* Shortcut strip matching real ShashyTerminal X11 screenshot */}
      <div className="px-3.5 pt-2.5 pb-1.5 bg-[#000000] font-mono text-[11px] text-[#E6EDF3] space-y-1.5 border-b border-white/80">
        <div className="text-[#E6EDF3] truncate">
          Ctrl+T: New | Ctrl+Tab: Next | Ctrl+W: Close
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {[
            { id: 'launch' as const, label: 'Tab 1' },
            { id: 'pipeline' as const, label: 'Tab 2: pipe' },
            { id: 'multiwatch' as const, label: 'Tab 3: watch' },
            { id: 'jobs' as const, label: 'Tab 4: jobs' },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`text-[11px] font-mono whitespace-nowrap transition-colors px-1 py-0.5 ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-[#82909E] hover:text-[#D8E1E8]'
                }`}
              >
                {active ? `[*] ${item.label}` : `[ ] ${item.label}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Terminal output canvas */}
      <div className="p-3.5 bg-[#000000] text-[#F1F5F9] font-mono text-[11.5px] leading-relaxed min-h-[154px] space-y-1.5">
        {tab === 'launch' && (
          <>
            <div>Welcome to ShashyTerminal!</div>
            <div>Type a Linux command and press Enter.</div>
            <div className="pt-0.5">
              <span>ShashyTerminal@/home/shashwat-chaudhary&gt; </span>
              <span className="inline-block w-[1.5px] h-[13px] bg-white align-middle" />
            </div>
            <div className="pt-6 text-[10px] text-[#7E8B97]">
              Interactive view modeled on your ShashyTerminal X11 capture · switch tabs above
            </div>
          </>
        )}
        {tab === 'pipeline' && (
          <>
            <div>
              <span>ShashyTerminal@/home/shashwat-chaudhary/src&gt; </span>
              <span className="text-[#76B900]">grep -rn &quot;fork(&quot; . | sort | wc -l &gt; out.txt</span>
            </div>
            <div className="text-[#9AA7B4]">
              [pipeline] 3 stages chained via pipe() + dup2() · waitpid reaped
            </div>
            <div className="pt-1">
              <span>ShashyTerminal@/home/shashwat-chaudhary/src&gt; </span>
              <span className="text-[#76B900]">cat &lt; out.txt</span>
            </div>
            <div className="text-[#36C5F0]">14</div>
          </>
        )}
        {tab === 'multiwatch' && (
          <>
            <div>
              <span>ShashyTerminal@/home/shashwat-chaudhary&gt; </span>
              <span className="text-[#76B900]">multiWatch [&quot;date +%T&quot;, &quot;uptime -p&quot;]</span>
            </div>
            <div className="text-[#36C5F0]">&quot;date +%T&quot; · concurrent synchronized stream</div>
            <div className="text-[#C8D1D9]">&lt;- 14:22:08</div>
            <div className="text-[#36C5F0]">&quot;uptime -p&quot; · concurrent synchronized stream</div>
            <div className="text-[#C8D1D9]">&lt;- up 3 hours, 18 minutes</div>
          </>
        )}
        {tab === 'jobs' && (
          <>
            <div>
              <span>ShashyTerminal@/home/shashwat-chaudhary&gt; </span>
              <span className="text-[#76B900]">./worker_task &amp;</span>
            </div>
            <div className="text-[#C8D1D9]">[1] 48219 running in background</div>
            <div>
              <span>ShashyTerminal@/home/shashwat-chaudhary&gt; </span>
              <span className="text-[#9AA7B4]">^C  # SIGINT forwarded to foreground job</span>
            </div>
            <div className="text-[#9AA7B4]">[SIGCHLD] PID 48219 reaped via WNOHANG</div>
          </>
        )}
      </div>
    </div>
  );
}

export function BatteryMiniPreview() {
  const [view, setView] = useState<'curve' | 'attention' | 'pipeline'>('curve');

  const attentionWeights = [0.06, 0.08, 0.11, 0.14, 0.28, 0.12, 0.19, 0.34, 0.22, 0.39, 0.46, 0.31];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[#0E1318] text-[#E6EDF3] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#161D24] border-b border-[#2A343E] gap-2 overflow-x-auto">
        <div className="flex items-center gap-1">
          {[
            { id: 'curve' as const, label: 'SOH Curve' },
            { id: 'attention' as const, label: 'TDAN Attention' },
            { id: 'pipeline' as const, label: '7-Stage Flow' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${
                view === item.id
                  ? 'bg-[#76B900]/20 text-[#76B900]'
                  : 'text-[#82909E] hover:text-[#E6EDF3]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-mono text-[#7E8B97] whitespace-nowrap shrink-0">
          Illustrative
        </span>
      </div>

      <div className="p-4 min-h-[178px] flex flex-col justify-between">
        {view === 'curve' && (
          <>
            <svg viewBox="0 0 360 118" className="w-full h-auto" aria-label="Illustrative SOH sparkline">
              {[22, 52, 82].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="348"
                  y2={y}
                  stroke="#28323C"
                  strokeWidth="0.8"
                />
              ))}
              <line
                x1="12"
                y1="92"
                x2="348"
                y2="92"
                stroke="#EAB308"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              <text x="344" y="88" textAnchor="end" fontSize="8" fill="#EAB308" fontFamily="JetBrains Mono, monospace">
                EOL threshold
              </text>
              <path
                d="M 16 18 L 62 28 L 106 39 L 138 35 L 184 54 L 228 69 L 254 64 L 298 83 L 344 100"
                fill="none"
                stroke="#F5F7FA"
                strokeWidth="1.6"
                strokeOpacity="0.8"
              />
              <path
                d="M 16 20 L 62 29 L 106 40 L 138 37 L 184 53 L 228 68 L 254 65 L 298 82 L 344 99"
                fill="none"
                stroke="#76B900"
                strokeWidth="2.1"
              />
            </svg>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#9AA7B4] pt-2 border-t border-[#222B34]">
              <span>SOH = (C_current / C_rated) × 100</span>
              <span className="text-[#76B900]">TDAN → XGBoost</span>
            </div>
          </>
        )}

        {view === 'attention' && (
          <>
            <div className="space-y-2">
              <div className="text-[11px] font-mono text-[#9AA7B4]">
                Temporal attention weights across cycle window (αₜ)
              </div>
              <div className="grid grid-cols-12 gap-1.5 items-end h-[88px] pt-2">
                {attentionWeights.map((w, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className="w-full rounded-t-sm"
                      style={{
                        height: `${Math.round((w / 0.5) * 100)}%`,
                        backgroundColor: w > 0.26 ? '#76B900' : '#33414E',
                      }}
                    />
                    <span className="text-[8.5px] font-mono text-[#6E7C8A] tabular-nums">
                      t{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-[10.5px] font-mono text-[#9AA7B4] pt-2 border-t border-[#222B34]">
              Higher weights emphasize informative degradation knees &amp; rebounds
            </div>
          </>
        )}

        {view === 'pipeline' && (
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            {[
              '01. Cycle data',
              '02. Data prep',
              '03. TDAN attn',
              '04. Feature repr',
              '05. RF & XGBoost',
              '06. SOH + RUL',
              '07. Eval & resid',
              'Patent 202641073777',
            ].map((item, idx) => (
              <div
                key={item}
                className={`px-2.5 py-2 rounded border ${
                  idx === 2 || idx === 4
                    ? 'border-[#76B900]/60 text-[#76B900] bg-[#76B900]/8'
                    : idx === 7
                    ? 'border-[#EAB308]/45 text-[#EAB308] bg-[#EAB308]/6'
                    : 'border-[#2A343E] text-[#C8D1D9] bg-[#141A21]'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function HospitalRLMiniPreview() {
  const [view, setView] = useState<'queue' | 'mdp' | 'fairness'>('queue');

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[#0E1318] text-[#E6EDF3] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#161D24] border-b border-[#2A343E] gap-2 overflow-x-auto">
        <div className="flex items-center gap-1">
          {[
            { id: 'queue' as const, label: 'Queues & ICU' },
            { id: 'mdp' as const, label: 'MDP Tuple' },
            { id: 'fairness' as const, label: 'Fairness Gap' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${
                view === item.id
                  ? 'bg-[#36C5F0]/20 text-[#36C5F0]'
                  : 'text-[#82909E] hover:text-[#E6EDF3]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-[10px] font-mono text-[#7E8B97] whitespace-nowrap shrink-0">
          Illustrative
        </span>
      </div>

      <div className="p-4 min-h-[178px] flex flex-col justify-between font-mono">
        {view === 'queue' && (
          <>
            <div className="space-y-2.5 text-[11px]">
              <div className="flex items-center justify-between text-[#9AA7B4]">
                <span>Priority Slot Allocation Snapshot</span>
                <span className="text-[#36C5F0]">4 RL agents</span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[10.5px] mb-1">
                    <span className="text-[#E6EDF3]">High-Priority ICU Queue</span>
                    <span className="text-[#36C5F0]">Urgent triage</span>
                  </div>
                  <div className="grid grid-cols-8 gap-1">
                    {[1, 1, 1, 1, 1, 1, 0, 0].map((filled, i) => (
                      <div
                        key={i}
                        className={`h-3 rounded-xs ${
                          filled ? 'bg-[#36C5F0]' : 'bg-[#222B34]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10.5px] mb-1">
                    <span className="text-[#E6EDF3]">General / Low-Priority Queue</span>
                    <span className="text-[#76B900]">Starvation-guarded</span>
                  </div>
                  <div className="grid grid-cols-8 gap-1">
                    {[1, 1, 1, 1, 0, 0, 0, 0].map((filled, i) => (
                      <div
                        key={i}
                        className={`h-3 rounded-xs ${
                          filled ? 'bg-[#76B900]' : 'bg-[#222B34]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[10.5px] text-[#9AA7B4] pt-2 border-t border-[#222B34] flex justify-between">
              <span>Q · Linear Q · DQN · DDQN</span>
              <span className="text-[#36C5F0]">Streamlit Live</span>
            </div>
          </>
        )}

        {view === 'mdp' && (
          <div className="space-y-2 text-[11px]">
            <div className="text-[#36C5F0] text-xs font-semibold">MDP = (S, A, P, R, γ)</div>
            <div className="grid grid-cols-1 gap-1.5 text-[#C8D1D9]">
              <div><span className="text-[#36C5F0]">S</span> · Queue, priority, doctors, slots, ICU, no-shows</div>
              <div><span className="text-[#36C5F0]">A</span> · Assign slot, pick doctor, allocate ICU, postpone</div>
              <div><span className="text-[#36C5F0]">R</span> · R_alloc − P_wait − P_idle − P_unfair</div>
              <div><span className="text-[#36C5F0]">γ</span> · Future reward discount factor</div>
            </div>
          </div>
        )}

        {view === 'fairness' && (
          <>
            <div className="space-y-2.5 text-[11px]">
              <div className="text-xs text-[#E6EDF3]">
                FG = | W<sub className="text-[#36C5F0]">high</sub> − W<sub className="text-[#76B900]">low</sub> |
              </div>
              <p className="text-[11px] font-sans text-[#9AA7B4] leading-relaxed">
                Tracks waiting-time disparity between priority cohorts alongside cumulative reward—balancing urgent clinical care against low-priority starvation.
              </p>
            </div>
            <div className="text-[10.5px] text-[#9AA7B4] pt-2 border-t border-[#222B34]">
              See Fairness Analytics tab in the live Streamlit dashboard
            </div>
          </>
        )}
      </div>
    </div>
  );
}

