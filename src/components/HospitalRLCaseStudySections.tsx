import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { HospitalRLChart } from './ProjectCharts';
import type { Project } from '../types';

const MDP_SYMBOLS = [
  { symbol: 'S', meaning: 'Hospital scheduling states' },
  { symbol: 'A', meaning: 'Available scheduling actions' },
  { symbol: 'P', meaning: 'State-transition probabilities' },
  { symbol: 'R', meaning: 'Reward associated with decisions' },
  { symbol: 'γ', meaning: 'Discount factor for future rewards' },
];

export function HospitalRLCaseStudySections({ project }: { project: Project }) {
  const [activeAlg, setActiveAlg] = useState<'q' | 'lin' | 'dqn' | 'ddqn'>('q');

  return (
    <div className="space-y-12">
      {/* A. Problem statement */}
      <section className="space-y-4">
        <div className="text-xs font-mono text-[var(--accent-cyan)]">
          A. Problem statement
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
          Dynamic multi-constraint hospital resource allocation
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          Hospitals continuously allocate constrained appointment slots, limited doctor availability, and finite ICU capacity across arriving patients with varying clinical priority. Traditional fixed rules struggle as arrival patterns and congestion shift dynamically. The scheduler balances five competing objectives:
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            'Reduce patient waiting time',
            'Avoid idle doctors & resources',
            'Allocate resources efficiently',
            'Respect patient priority',
            'Maintain group fairness',
          ].map((obj, idx) => (
            <div
              key={obj}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 text-xs sm:text-sm text-[var(--text-main)]"
            >
              <div className="font-mono text-[11px] text-[var(--accent-cyan)] tabular-nums mb-1">
                0{idx + 1}
              </div>
              {obj}
            </div>
          ))}
        </div>
      </section>

      {/* B & C. RL Interaction Loop + MDP Formulation */}
      <section className="space-y-6 pt-8 border-t border-[var(--border-subtle)]">
        <div className="space-y-2">
          <div className="text-xs font-mono text-[var(--accent-cyan)]">
            B &amp; C. Markov Decision Process formulation
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
            Agent–Environment Loop &amp; MDP Tuple
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            The RL agent observes the current hospital state, executes a scheduling action, receives reward feedback, and transitions to the next state—learning policies that maximize cumulative discounted reward over repeated simulation episodes.
          </p>
        </div>

        {/* RL Loop strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'Hospital Environment', desc: 'Patients, doctors, slots & ICU resources' },
            { label: 'State (sₜ)', desc: 'Current hospital conditions' },
            { label: 'RL Agent', desc: 'Learns scheduling policy π(s)' },
            { label: 'Action (aₜ)', desc: 'Scheduling & allocation decision' },
            { label: 'Reward & sₜ₊₁', desc: 'Feedback improving future decisions' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5"
            >
              <div className="text-[11px] font-mono text-[var(--accent-cyan)] tabular-nums">
                Step {idx + 1}
              </div>
              <div className="font-display text-sm font-semibold text-[var(--text-main)] mt-0.5">
                {item.label}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1.2fr] items-start">
          <div className="space-y-4">
            <MathFormula accent="cyan" label="Formal MDP tuple">
              MDP = ( S, A, P, R, γ )
            </MathFormula>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 text-[var(--text-muted)]">
                    <th className="py-2.5 px-4 font-medium w-24">Symbol</th>
                    <th className="py-2.5 px-4 font-medium">Meaning in project</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {MDP_SYMBOLS.map((row) => (
                    <tr key={row.symbol}>
                      <td className="py-2.5 px-4 font-mono font-semibold text-[var(--accent-cyan)]">
                        {row.symbol}
                      </td>
                      <td className="py-2.5 px-4">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <MathFormula
              accent="cyan"
              label="Conceptual reward decomposition"
              note="Illustrative representation of the design objectives—not a claim of the exact numerical coefficients inside the repository."
            >
              R = R<sub>allocation</sub> − P<sub>waiting</sub> − P<sub>idle</sub> − P<sub>unfairness</sub>
            </MathFormula>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2">
                <h3 className="font-display text-sm font-semibold text-[var(--text-main)]">
                  State space (S)
                </h3>
                <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <li>– Current time / scheduling slot</li>
                  <li>– Patient arrivals &amp; waiting queue</li>
                  <li>– Patient priority levels</li>
                  <li>– Doctor &amp; appointment-slot availability</li>
                  <li>– ICU resource availability</li>
                  <li>– No-show probabilities</li>
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2">
                <h3 className="font-display text-sm font-semibold text-[var(--text-main)]">
                  Action space (A)
                </h3>
                <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <li>– Assign patient to available slot</li>
                  <li>– Select an available doctor</li>
                  <li>– Allocate clinical / ICU resources</li>
                  <li>– Postpone decision when full</li>
                </ul>
                <p className="text-[11px] text-[var(--text-muted)] pt-1">
                  Exact action encoding &amp; constraints are governed by the simulator environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Interactive 4 RL Algorithms & Equations */}
      <section className="space-y-5 pt-8 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[var(--accent-cyan)]">
              D. Algorithms implemented
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)] mt-1">
              Tabular, Linear &amp; Deep Value-Based RL Agents
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-x-auto">
            {[
              { id: 'q' as const, label: '1. Q-Learning' },
              { id: 'lin' as const, label: '2. Linear Q' },
              { id: 'dqn' as const, label: '3. DQN' },
              { id: 'ddqn' as const, label: '4. DDQN' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAlg(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeAlg === tab.id
                    ? 'bg-[var(--bg-card)] text-[var(--accent-cyan)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
          {activeAlg === 'q' && (
            <>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  Q-Learning (Tabular Model-Free Baseline)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Model-free algorithm learning the expected long-term return of taking action{' '}
                  <span className="font-mono">a</span> in state <span className="font-mono">s</span>. Serves as the foundational baseline for comparing linear and neural methods.
                </p>
              </div>
              <MathFormula accent="cyan" label="Bellman temporal-difference update">
                Q(s, a) ← Q(s, a) + α [ r + γ max<sub>a&apos;</sub> Q(s&apos;, a&apos;) − Q(s, a) ]
              </MathFormula>
              <div className="grid gap-2 sm:grid-cols-3 text-xs text-[var(--text-secondary)] font-mono">
                <div>s, s&apos; : current &amp; next state</div>
                <div>a : selected scheduling action</div>
                <div>r : immediate reward</div>
                <div>α : learning rate</div>
                <div>γ : discount factor</div>
              </div>
            </>
          )}

          {activeAlg === 'lin' && (
            <>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  Linear Q-Learning (Function Approximation)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Approximates the action-value function with a parameterized linear combination of state features rather than storing an entry for every discrete state–action pair—useful as hospital state dimensions expand.
                </p>
              </div>
              <MathFormula accent="cyan" label="Linear action-value approximation">
                Q(s, a) = w<sub>a</sub><sup>T</sup> φ(s)
              </MathFormula>
              <div className="grid gap-2 sm:grid-cols-2 text-xs text-[var(--text-secondary)] font-mono">
                <div>φ(s) : feature representation of hospital state</div>
                <div>w_a : learnable parameter vector for action a</div>
              </div>
            </>
          )}

          {activeAlg === 'dqn' && (
            <>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  Deep Q-Network (DQN)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Replaces the lookup table with a neural network that accepts the hospital state representation and outputs estimated Q-values for all candidate scheduling actions.
                </p>
              </div>
              <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                {[
                  '1. Observe current hospital state',
                  '2. Pass state into neural Q-network',
                  '3. Estimate Q-values for scheduling actions',
                  '4. Select action via exploration / exploitation',
                  '5. Observe reward and next state',
                  '6. Train network using recorded experience',
                ].map((step) => (
                  <li
                    key={step}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2.5"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </>
          )}

          {activeAlg === 'ddqn' && (
            <>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--text-main)]">
                  Double Deep Q-Network (DDQN)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                  Addresses standard DQN&apos;s tendency to overestimate action values by decoupling next-action selection (online network) from action-value evaluation (target network).
                </p>
              </div>
              <MathFormula accent="cyan" label="Decoupled Double DQN target">
                y = r + γ Q<sub>target</sub>( s&apos;, argmax<sub>a&apos;</sub> Q<sub>online</sub>(s&apos;, a&apos;) )
              </MathFormula>
              <div className="grid gap-2 sm:grid-cols-2 text-xs text-[var(--text-secondary)]">
                <div>– Online network selects the greedy next scheduling action.</div>
                <div>– Lagging target network evaluates that selected action&apos;s Q-value.</div>
              </div>
            </>
          )}
        </div>

        {/* Summary comparison table */}
        {project.rlAlgorithms && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
            <div className="px-5 py-3 border-b border-[var(--border-subtle)] text-xs font-display font-semibold text-[var(--text-main)]">
              Side-by-Side Algorithm Overview
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 text-[var(--text-muted)]">
                    <th className="py-2.5 px-4 font-medium">Algorithm</th>
                    <th className="py-2.5 px-4 font-medium">Value Representation</th>
                    <th className="py-2.5 px-4 font-medium">Strength</th>
                    <th className="py-2.5 px-4 font-medium">Trade-off</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {project.rlAlgorithms.map((alg) => (
                    <tr key={alg.name}>
                      <td className="py-2.5 px-4 font-semibold text-[var(--text-main)] whitespace-nowrap">
                        {alg.name}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-xs">{alg.representation}</td>
                      <td className="py-2.5 px-4">{alg.stability}</td>
                      <td className="py-2.5 px-4">{alg.tradeoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* E. 7-step architecture summary */}
      {project.pipelineSteps && (
        <section className="space-y-4 pt-8 border-t border-[var(--border-subtle)]">
          <div className="text-xs font-mono text-[var(--accent-cyan)]">
            E. 7-stage system architecture
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
            End-to-End Scheduling &amp; Dashboard Pipeline
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.pipelineSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-1.5"
              >
                <div className="font-mono text-xs text-[var(--accent-cyan)] tabular-nums">
                  {s.step}
                </div>
                <div className="font-display text-sm font-semibold text-[var(--text-main)]">
                  {s.title}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* F. Fairness Analysis & Visual Analytics */}
      <section className="space-y-6 pt-8 border-t border-[var(--border-subtle)]">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] items-start">
          <div className="space-y-3">
            <div className="text-xs font-mono text-[var(--accent-cyan)]">
              F. Fairness analysis
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
              Evaluating Optimization Beyond Cumulative Reward
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              A scheduling policy can achieve high total throughput while repeatedly delaying lower-priority patients. Evaluating cumulative reward or utilization alone misses whether one group is disproportionately disadvantaged.
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
              <li>– Average waiting time by priority group</li>
              <li>– Scheduling allocation share across cohorts</li>
              <li>– Differences in waiting-time outcomes between tiers</li>
              <li>– Detecting starvation of lower-priority queues</li>
            </ul>
          </div>

          <div className="space-y-3">
            <MathFormula
              accent="cyan"
              label="Illustrative fairness-gap calculation"
              note="Where W_high and W_low represent average waiting times for high-priority and low-priority patient groups."
            >
              FG = | W<sub>high</sub> − W<sub>low</sub> |
            </MathFormula>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <span className="font-semibold text-[var(--text-main)]">Clinical nuance:</span>{' '}
              A lower fairness gap indicates closer average waiting times, yet fairness cannot be judged by{' '}
              <span className="font-mono">FG</span> alone—different clinical priorities legitimately require different waiting times. The goal is balancing urgent triage with non-starvation.
            </div>
          </div>
        </div>

        <HospitalRLChart liveDemoUrl={project.liveDemoUrl} />

        {/* Pending experimental numbers table (non-fabricated) */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <span className="text-xs font-display font-semibold text-[var(--text-main)]">
              Quantitative Simulation Comparison
            </span>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              Pending exact exported runs · no invented figures
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 text-[var(--text-muted)]">
                  <th className="py-2.5 px-4 font-medium">Agent</th>
                  <th className="py-2.5 px-3 font-medium text-right">Avg Reward</th>
                  <th className="py-2.5 px-3 font-medium text-right">W_high</th>
                  <th className="py-2.5 px-3 font-medium text-right">W_low</th>
                  <th className="py-2.5 px-3 font-medium text-right">Fairness Gap</th>
                  <th className="py-2.5 px-4 font-medium text-right">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] font-mono tabular-nums text-[var(--text-muted)]">
                {['Q-Learning', 'Linear Q-Learning', 'DQN', 'DDQN'].map((name) => (
                  <tr key={name}>
                    <td className="py-2.5 px-4 font-sans font-medium text-[var(--text-main)]">
                      {name}
                    </td>
                    <td className="py-2.5 px-3 text-right">—</td>
                    <td className="py-2.5 px-3 text-right">—</td>
                    <td className="py-2.5 px-3 text-right">—</td>
                    <td className="py-2.5 px-3 text-right">—</td>
                    <td className="py-2.5 px-4 text-right">—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* G. Interactive Streamlit Dashboard Modules */}
      {project.dashboardModules && (
        <section className="space-y-5 pt-8 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[var(--accent-cyan)]">
                G. Interactive Streamlit dashboard
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)] mt-1">
                Five Live Analytics Modules
              </h2>
            </div>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/10 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Streamlit App</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.dashboardModules.map((mod) => (
              <div
                key={mod.index}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2.5"
              >
                <div className="text-xs font-mono text-[var(--accent-cyan)] tabular-nums">
                  {mod.index}
                </div>
                <h3 className="font-display text-sm font-semibold text-[var(--text-main)]">
                  {mod.title}
                </h3>
                <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                  {mod.items.map((item) => (
                    <li key={item}>– {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
