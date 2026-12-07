import { useState } from 'react';

const BATTERY_CYCLES = [
  { cycle: 0, actual: 100.0, xgb: 99.6, rf: 99.1, rulActual: 190, rulXgb: 192, rulRf: 184 },
  { cycle: 20, actual: 97.6, xgb: 97.4, rf: 96.9, rulActual: 170, rulXgb: 171, rulRf: 165 },
  { cycle: 40, actual: 95.1, xgb: 95.0, rf: 94.3, rulActual: 150, rulXgb: 151, rulRf: 144 },
  { cycle: 60, actual: 92.8, xgb: 92.6, rf: 91.7, rulActual: 130, rulXgb: 129, rulRf: 124 },
  { cycle: 75, actual: 93.4, xgb: 93.0, rf: 91.1, rulActual: 115, rulXgb: 117, rulRf: 109 },
  { cycle: 95, actual: 89.2, xgb: 89.4, rf: 88.4, rulActual: 95, rulXgb: 96, rulRf: 90 },
  { cycle: 115, actual: 85.8, xgb: 85.7, rf: 84.7, rulActual: 75, rulXgb: 74, rulRf: 79 },
  { cycle: 135, actual: 82.1, xgb: 82.3, rf: 81.0, rulActual: 55, rulXgb: 56, rulRf: 60 },
  { cycle: 150, actual: 82.7, xgb: 82.2, rf: 80.2, rulActual: 40, rulXgb: 42, rulRf: 47 },
  { cycle: 170, actual: 78.6, xgb: 78.5, rf: 77.3, rulActual: 20, rulXgb: 21, rulRf: 25 },
  { cycle: 190, actual: 75.0, xgb: 75.2, rf: 73.8, rulActual: 0, rulXgb: 2, rulRf: 6 },
];

const ATTENTION_BINS = [
  { label: 't-11', weight: 0.04, note: 'Early stable region' },
  { label: 't-10', weight: 0.05, note: 'Baseline discharge' },
  { label: 't-9', weight: 0.06, note: 'Nominal drift' },
  { label: 't-8', weight: 0.07, note: 'Moderate fade' },
  { label: 't-7', weight: 0.13, note: 'Rest-period rebound' },
  { label: 't-6', weight: 0.06, note: 'Post-rebound settling' },
  { label: 't-5', weight: 0.08, note: 'Slope increase' },
  { label: 't-4', weight: 0.11, note: 'Voltage curve shift' },
  { label: 't-3', weight: 0.09, note: 'Accumulated wear' },
  { label: 't-2', weight: 0.14, note: 'Degradation knee onset' },
  { label: 't-1', weight: 0.17, note: 'Most recent fade context' },
];

const RESIDUAL_BINS = [
  { range: '−1.5', count: 2 },
  { range: '−1.0', count: 6 },
  { range: '−0.5', count: 16 },
  { range: '0.0', count: 28 },
  { range: '+0.5', count: 14 },
  { range: '+1.0', count: 5 },
  { range: '+1.5', count: 2 },
];

export function BatteryDegradationChart() {
  const [mode, setMode] = useState<'soh' | 'rul' | 'attention' | 'residuals'>('soh');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [showRf, setShowRf] = useState(true);

  const w = 640;
  const h = 248;
  const padL = 50;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xCycle = (cycle: number) => padL + (cycle / 190) * plotW;
  const ySoh = (soh: number) => padT + ((102 - soh) / 30) * plotH;
  const yRul = (rul: number) => padT + ((200 - rul) / 205) * plotH;

  const buildSohPath = (key: 'actual' | 'xgb' | 'rf') =>
    BATTERY_CYCLES.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${xCycle(pt.cycle).toFixed(1)} ${ySoh(pt[key]).toFixed(1)}`,
    ).join(' ');

  const buildRulPath = (key: 'rulActual' | 'rulXgb' | 'rulRf') =>
    BATTERY_CYCLES.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${xCycle(pt.cycle).toFixed(1)} ${yRul(pt[key]).toFixed(1)}`,
    ).join(' ');

  const hoveredCycle = hoverIdx !== null && (mode === 'soh' || mode === 'rul') ? BATTERY_CYCLES[hoverIdx] : null;
  const hoveredAttn = hoverIdx !== null && mode === 'attention' ? ATTENTION_BINS[hoverIdx] : null;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-display font-semibold text-[var(--text-main)]">
            {mode === 'soh' && 'Illustrative SOH: Actual vs. Predicted'}
            {mode === 'rul' && 'Illustrative RUL: Remaining Operating Cycles'}
            {mode === 'attention' && 'Illustrative TDAN Temporal Attention Weights'}
            {mode === 'residuals' && 'Illustrative Residual Error Distribution'}
          </h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Conceptual visual template only — attach real notebook plots below to display verified experimental runs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)]">
          {[
            { id: 'soh' as const, label: 'SOH' },
            { id: 'rul' as const, label: 'RUL' },
            { id: 'attention' as const, label: 'Attention' },
            { id: 'residuals' as const, label: 'Residuals' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                setHoverIdx(null);
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === tab.id
                  ? 'bg-[var(--bg-card)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        {mode === 'soh' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label="Illustrative SOH actual versus predicted graph"
          >
            {[75, 80, 85, 90, 95, 100].map((tick) => (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={ySoh(tick)}
                  x2={w - padR}
                  y2={ySoh(tick)}
                  stroke="var(--border-subtle)"
                  strokeWidth="0.7"
                  strokeOpacity="0.55"
                />
                <text
                  x={padL - 8}
                  y={ySoh(tick) + 3.5}
                  textAnchor="end"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {tick}%
                </text>
              </g>
            ))}

            {[0, 40, 80, 120, 160, 190].map((c) => (
              <text
                key={c}
                x={xCycle(c)}
                y={h - 10}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill="var(--text-muted)"
              >
                {c}
              </text>
            ))}

            <line
              x1={padL}
              y1={ySoh(75)}
              x2={w - padR}
              y2={ySoh(75)}
              stroke="#EAB308"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            <text
              x={w - padR - 4}
              y={ySoh(75) - 5}
              textAnchor="end"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fill="#EAB308"
            >
              End-of-life threshold (illustrative)
            </text>

            <path d={buildSohPath('actual')} fill="none" stroke="var(--text-main)" strokeWidth="2" strokeOpacity="0.85" />
            <path d={buildSohPath('xgb')} fill="none" stroke="var(--accent-primary)" strokeWidth="2.3" />
            {showRf && (
              <path
                d={buildSohPath('rf')}
                fill="none"
                stroke="var(--accent-cyan)"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
            )}

            {hoveredCycle && (
              <line
                x1={xCycle(hoveredCycle.cycle)}
                y1={padT}
                x2={xCycle(hoveredCycle.cycle)}
                y2={h - padB}
                stroke="var(--border-strong)"
                strokeDasharray="3 3"
              />
            )}

            {BATTERY_CYCLES.map((pt, idx) => (
              <g key={pt.cycle}>
                <circle
                  cx={xCycle(pt.cycle)}
                  cy={ySoh(pt.xgb)}
                  r={hoverIdx === idx ? 4.5 : 2.2}
                  fill="var(--accent-primary)"
                />
                <rect
                  x={xCycle(pt.cycle) - 18}
                  y={padT}
                  width={36}
                  height={plotH}
                  fill="transparent"
                  onMouseEnter={() => setHoverIdx(idx)}
                  className="cursor-crosshair"
                />
              </g>
            ))}
          </svg>
        )}

        {mode === 'rul' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label="Illustrative RUL actual versus predicted countdown graph"
          >
            {[0, 50, 100, 150, 200].map((tick) => (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={yRul(tick)}
                  x2={w - padR}
                  y2={yRul(tick)}
                  stroke="var(--border-subtle)"
                  strokeWidth="0.7"
                  strokeOpacity="0.55"
                />
                <text
                  x={padL - 8}
                  y={yRul(tick) + 3.5}
                  textAnchor="end"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {tick}
                </text>
              </g>
            ))}
            {[0, 40, 80, 120, 160, 190].map((c) => (
              <text
                key={c}
                x={xCycle(c)}
                y={h - 10}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill="var(--text-muted)"
              >
                Cyc {c}
              </text>
            ))}

            <path d={buildRulPath('rulActual')} fill="none" stroke="var(--text-main)" strokeWidth="2" strokeOpacity="0.85" />
            <path d={buildRulPath('rulXgb')} fill="none" stroke="var(--accent-primary)" strokeWidth="2.3" />
            {showRf && (
              <path
                d={buildRulPath('rulRf')}
                fill="none"
                stroke="var(--accent-cyan)"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
            )}

            {BATTERY_CYCLES.map((pt, idx) => (
              <rect
                key={pt.cycle}
                x={xCycle(pt.cycle) - 18}
                y={padT}
                width={36}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(idx)}
                className="cursor-crosshair"
              />
            ))}
          </svg>
        )}

        {mode === 'attention' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label="Illustrative TDAN temporal attention weights across a sliding cycle window"
          >
            {[0, 0.05, 0.1, 0.15, 0.2].map((tick) => {
              const y = padT + ((0.2 - tick) / 0.2) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={w - padR}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="0.7"
                    strokeOpacity="0.55"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {tick.toFixed(2)}
                  </text>
                </g>
              );
            })}

            {ATTENTION_BINS.map((bin, idx) => {
              const slotW = plotW / ATTENTION_BINS.length;
              const barW = slotW * 0.62;
              const x = padL + idx * slotW + (slotW - barW) / 2;
              const barH = (bin.weight / 0.2) * plotH;
              const y = padT + plotH - barH;
              const active = hoverIdx === idx;
              const salient = bin.weight >= 0.11;
              return (
                <g
                  key={bin.label}
                  onMouseEnter={() => setHoverIdx(idx)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="3"
                    fill={
                      active || salient
                        ? 'var(--accent-primary)'
                        : 'var(--border-strong)'
                    }
                    fillOpacity={active ? 1 : salient ? 0.85 : 0.7}
                  />
                  <text
                    x={x + barW / 2}
                    y={h - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill={active ? 'var(--accent-primary)' : 'var(--text-muted)'}
                  >
                    {bin.label}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {mode === 'residuals' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            role="img"
            aria-label="Illustrative centered residual error histogram"
          >
            {[0, 10, 20, 30].map((tick) => {
              const y = padT + ((32 - tick) / 32) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={w - padR}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="0.7"
                    strokeOpacity="0.55"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {RESIDUAL_BINS.map((bin, idx) => {
              const slotW = plotW / RESIDUAL_BINS.length;
              const barW = slotW * 0.66;
              const x = padL + idx * slotW + (slotW - barW) / 2;
              const barH = (bin.count / 32) * plotH;
              const y = padT + plotH - barH;
              return (
                <g key={bin.range}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="3"
                    fill={bin.range === '0.0' ? 'var(--accent-primary)' : 'var(--accent-cyan)'}
                    fillOpacity={bin.range === '0.0' ? 0.9 : 0.6}
                  />
                  <text
                    x={x + barW / 2}
                    y={h - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {bin.range}
                  </text>
                </g>
              );
            })}
            <text
              x={w / 2}
              y={padT + 10}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fill="var(--text-muted)"
            >
              Ideal residuals cluster tightly &amp; symmetrically around 0.0 (illustrative)
            </text>
          </svg>
        )}
      </div>

      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
        {(mode === 'soh' || mode === 'rul') ? (
          <>
            <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[var(--text-main)] inline-block" /> Actual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[var(--accent-primary)] inline-block" /> TDAN + XGBoost
              </span>
              {showRf && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[var(--accent-cyan)] inline-block" /> TDAN + Random Forest
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowRf((v) => !v)}
                className="text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-2"
              >
                {showRf ? 'hide RF' : 'show RF'}
              </button>
            </div>
            <div className="font-mono tabular-nums text-[var(--text-muted)]">
              {hoveredCycle
                ? mode === 'soh'
                  ? `Cyc ${hoveredCycle.cycle} · illustrative curve point`
                  : `Cyc ${hoveredCycle.cycle} · remaining life trend`
                : 'Hover curve to inspect trend'}
            </div>
          </>
        ) : mode === 'attention' ? (
          <div className="font-mono text-[var(--text-muted)]">
            {hoveredAttn
              ? `${hoveredAttn.label} · relative emphasis (${hoveredAttn.note})`
              : 'Hover bars to see how TDAN prioritizes informative cycles'}
          </div>
        ) : (
          <div className="font-mono text-[var(--text-muted)]">
            Residuals = y_actual − y_predicted · checks bias &amp; tail outliers
          </div>
        )}
      </div>
    </div>
  );
}

const RL_EPISODES = [
  { ep: 0, q: -120, lin: -125, dqn: -118, ddqn: -116 },
  { ep: 100, q: -85, lin: -90, dqn: -74, ddqn: -68 },
  { ep: 200, q: -58, lin: -64, dqn: -42, ddqn: -36 },
  { ep: 300, q: -36, lin: -45, dqn: -18, ddqn: -10 },
  { ep: 400, q: -22, lin: -31, dqn: 4, ddqn: 14 },
  { ep: 500, q: -12, lin: -20, dqn: 19, ddqn: 29 },
  { ep: 600, q: -5, lin: -14, dqn: 26, ddqn: 38 },
  { ep: 700, q: -2, lin: -11, dqn: 31, ddqn: 44 },
  { ep: 800, q: 1, lin: -9, dqn: 33, ddqn: 47 },
];

const FAIRNESS_PROFILES = [
  { policy: 'Greedy Urgency', highWait: 18, lowWait: 84 },
  { policy: 'Q-Learning', highWait: 26, lowWait: 56 },
  { policy: 'Linear Q', highWait: 29, lowWait: 52 },
  { policy: 'DQN', highWait: 22, lowWait: 44 },
  { policy: 'DDQN', highWait: 20, lowWait: 39 },
];

const SLOT_TIMELINE = [
  { slot: 'S1', high: 3, low: 2, idle: 1 },
  { slot: 'S2', high: 4, low: 2, idle: 0 },
  { slot: 'S3', high: 2, low: 3, idle: 1 },
  { slot: 'S4', high: 4, low: 1, idle: 1 },
  { slot: 'S5', high: 3, low: 3, idle: 0 },
  { slot: 'S6', high: 5, low: 1, idle: 0 },
  { slot: 'S7', high: 2, low: 4, idle: 0 },
  { slot: 'S8', high: 3, low: 2, idle: 1 },
];

export function HospitalRLChart({ liveDemoUrl }: { liveDemoUrl?: string }) {
  const [view, setView] = useState<'reward' | 'fairness' | 'slots'>('reward');
  const [selectedAlg, setSelectedAlg] = useState<'all' | 'ddqn' | 'dqn' | 'q' | 'lin'>('all');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const w = 640;
  const h = 244;
  const padL = 48;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xPos = (ep: number) => padL + (ep / 800) * plotW;
  const yPos = (val: number) => padT + ((60 - val) / 195) * plotH;

  const pathFor = (key: 'q' | 'lin' | 'dqn' | 'ddqn') =>
    RL_EPISODES.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${xPos(pt.ep).toFixed(1)} ${yPos(pt[key]).toFixed(1)}`,
    ).join(' ');

  const hovered = hoverIdx !== null && view === 'reward' ? RL_EPISODES[hoverIdx] : null;

  const series: { key: 'ddqn' | 'dqn' | 'q' | 'lin'; label: string; color: string; dash?: string }[] = [
    { key: 'ddqn', label: 'DDQN', color: 'var(--accent-cyan)' },
    { key: 'dqn', label: 'DQN', color: 'var(--accent-primary)' },
    { key: 'q', label: 'Q-Learning', color: 'var(--text-main)', dash: '4 3' },
    { key: 'lin', label: 'Linear Q', color: 'var(--text-muted)', dash: '2 3' },
  ];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-display font-semibold text-[var(--text-main)]">
            {view === 'reward' && 'Illustrative Training Reward Progression'}
            {view === 'fairness' && 'Illustrative Priority Waiting Time & Fairness Gap'}
            {view === 'slots' && 'Illustrative Scheduling Slot Allocation'}
          </h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Conceptual visual template only. Open the{' '}
            {liveDemoUrl ? (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-cyan)] underline underline-offset-2"
              >
                live Streamlit dashboard
              </a>
            ) : (
              'Streamlit dashboard'
            )}{' '}
            for actual simulation runs.
          </p>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)]">
          {[
            { id: 'reward' as const, label: 'Rewards' },
            { id: 'fairness' as const, label: 'Fairness Gap' },
            { id: 'slots' as const, label: 'Slot Allocation' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setView(tab.id);
                setHoverIdx(null);
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap ${
                view === tab.id
                  ? 'bg-[var(--bg-card)] text-[var(--accent-cyan)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'reward' && (
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all' as const, label: 'All agents' },
            { id: 'ddqn' as const, label: 'DDQN' },
            { id: 'dqn' as const, label: 'DQN' },
            { id: 'q' as const, label: 'Q-Learning' },
            { id: 'lin' as const, label: 'Linear Q' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSelectedAlg(btn.id)}
              className={`px-2.5 py-1 text-[11px] font-mono rounded border transition-colors whitespace-nowrap ${
                selectedAlg === btn.id
                  ? 'border-[var(--accent-cyan)] text-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-x-auto">
        {view === 'reward' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            onMouseLeave={() => setHoverIdx(null)}
            role="img"
            aria-label="Illustrative RL training reward comparison across Q-Learning, Linear Q, DQN, and DDQN"
          >
            {[-120, -80, -40, 0, 40].map((tick) => (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={yPos(tick)}
                  x2={w - padR}
                  y2={yPos(tick)}
                  stroke="var(--border-subtle)"
                  strokeWidth={tick === 0 ? '1' : '0.65'}
                  strokeOpacity={tick === 0 ? '0.9' : '0.5'}
                />
                <text
                  x={padL - 8}
                  y={yPos(tick) + 3.5}
                  textAnchor="end"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {tick}
                </text>
              </g>
            ))}

            {[0, 200, 400, 600, 800].map((ep) => (
              <text
                key={ep}
                x={xPos(ep)}
                y={h - 10}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill="var(--text-muted)"
              >
                Ep {ep}
              </text>
            ))}

            {series.map((s) => {
              const visible = selectedAlg === 'all' || selectedAlg === s.key;
              return (
                <path
                  key={s.key}
                  d={pathFor(s.key)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={selectedAlg === s.key ? 2.6 : 1.9}
                  strokeDasharray={s.dash}
                  strokeOpacity={visible ? 1 : 0.14}
                />
              );
            })}

            {hovered && (
              <line
                x1={xPos(hovered.ep)}
                y1={padT}
                x2={xPos(hovered.ep)}
                y2={h - padB}
                stroke="var(--border-strong)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            {RL_EPISODES.map((pt, idx) => (
              <rect
                key={pt.ep}
                x={xPos(pt.ep) - 24}
                y={padT}
                width={48}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(idx)}
                className="cursor-crosshair"
              />
            ))}
          </svg>
        )}

        {view === 'fairness' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            role="img"
            aria-label="Illustrative high-priority versus low-priority waiting time comparison"
          >
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = padT + ((100 - tick) / 100) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={w - padR}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="0.65"
                    strokeOpacity="0.5"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {FAIRNESS_PROFILES.map((row, idx) => {
              const groupW = plotW / FAIRNESS_PROFILES.length;
              const cx = padL + idx * groupW + groupW / 2;
              const barW = 22;
              const hHigh = (row.highWait / 100) * plotH;
              const hLow = (row.lowWait / 100) * plotH;
              return (
                <g key={row.policy}>
                  <rect
                    x={cx - barW - 3}
                    y={padT + plotH - hHigh}
                    width={barW}
                    height={hHigh}
                    rx="3"
                    fill="var(--accent-cyan)"
                  />
                  <rect
                    x={cx + 3}
                    y={padT + plotH - hLow}
                    width={barW}
                    height={hLow}
                    rx="3"
                    fill="var(--accent-primary)"
                    fillOpacity="0.82"
                  />
                  <text
                    x={cx}
                    y={h - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {row.policy}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {view === 'slots' && (
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto min-w-[420px]"
            role="img"
            aria-label="Illustrative stacked doctor and ICU slot utilization across time slots"
          >
            {[0, 2, 4, 6].map((tick) => {
              const y = padT + ((6 - tick) / 6) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={w - padR}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="0.65"
                    strokeOpacity="0.5"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {SLOT_TIMELINE.map((s, idx) => {
              const groupW = plotW / SLOT_TIMELINE.length;
              const barW = groupW * 0.56;
              const x = padL + idx * groupW + (groupW - barW) / 2;
              const hHigh = (s.high / 6) * plotH;
              const hLow = (s.low / 6) * plotH;
              const hIdle = (s.idle / 6) * plotH;
              const yHigh = padT + plotH - hHigh;
              const yLow = yHigh - hLow;
              const yIdle = yLow - hIdle;
              return (
                <g key={s.slot}>
                  <rect x={x} y={yHigh} width={barW} height={hHigh} fill="var(--accent-cyan)" />
                  <rect x={x} y={yLow} width={barW} height={hLow} fill="var(--accent-primary)" />
                  {s.idle > 0 && (
                    <rect
                      x={x}
                      y={yIdle}
                      width={barW}
                      height={hIdle}
                      fill="var(--border-strong)"
                      fillOpacity="0.45"
                    />
                  )}
                  <text
                    x={x + barW / 2}
                    y={h - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="var(--text-muted)"
                  >
                    {s.slot}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
        {view === 'reward' ? (
          <>
            <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
              {series.map((s) => (
                <span key={s.key} className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: s.color }} />
                  {s.label}
                </span>
              ))}
            </div>
            <div className="font-mono tabular-nums text-[var(--text-muted)]">
              {hovered
                ? `Episode ${hovered.ep} · conceptual trajectory`
                : 'Hover curve · check Streamlit for exact metrics'}
            </div>
          </>
        ) : view === 'fairness' ? (
          <>
            <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[var(--accent-cyan)] inline-block" /> High-priority wait (W_high)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[var(--accent-primary)] inline-block" /> Low-priority wait (W_low)
              </span>
            </div>
            <div className="font-mono text-[var(--text-muted)]">
              Illustrative scale · FG = |W_high − W_low|
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[var(--accent-cyan)] inline-block" /> High priority
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[var(--accent-primary)] inline-block" /> Low priority
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[var(--border-strong)] inline-block" /> Idle capacity
              </span>
            </div>
            <div className="font-mono text-[var(--text-muted)]">
              Illustrative resource allocation timeline
            </div>
          </>
        )}
      </div>
    </div>
  );
}
