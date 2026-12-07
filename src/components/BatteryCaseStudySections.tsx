import { BatteryDegradationChart } from './ProjectCharts';
import { Fraction, MathFormula } from './MathFormula';
import type { Project } from '../types';

export function BatteryCaseStudySections({ project }: { project: Project }) {
  return (
    <div className="space-y-12">
      {/* A. Problem statement */}
      <section className="space-y-4">
        <div className="text-xs font-mono text-[var(--accent-primary)]">
          A. Problem statement
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
          Why single measurements fail on lithium-ion degradation
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          Lithium-ion batteries gradually lose capacity and performance across repeated charging and discharging cycles. In electric vehicles, energy storage systems, and battery management systems (BMS), this creates two operational questions:
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <div className="text-xs font-mono text-[var(--accent-primary)] tabular-nums">01</div>
            <div className="font-display text-base font-semibold text-[var(--text-main)] mt-1">
              How healthy is the battery currently?
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Answered by State of Health (SOH) relative to rated fresh-cell capacity.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
            <div className="text-xs font-mono text-[var(--accent-primary)] tabular-nums">02</div>
            <div className="font-display text-base font-semibold text-[var(--text-main)] mt-1">
              How many useful operating cycles remain?
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Answered by Remaining Useful Life (RUL) before reaching end-of-life.
            </p>
          </div>
        </div>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          Traditional monitoring relies on fixed thresholds or isolated readings. Because degradation is a cumulative time-dependent process, a single measurement cannot adequately reflect wear accumulated across earlier cycles. This project uses historical cycle trajectories and a hybrid deep-plus-classical ML pipeline to forecast both targets.
        </p>
      </section>

      {/* B. Understanding the two prediction objectives */}
      <section className="space-y-5 pt-8 border-t border-[var(--border-subtle)]">
        <div className="text-xs font-mono text-[var(--accent-primary)]">
          B. Prediction objectives
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
          State of Health (SOH) and Remaining Useful Life (RUL)
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--text-main)]">
                1. State of Health (SOH)
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                Indicates the current condition of a battery relative to its original rated condition, expressed as a percentage.
              </p>
            </div>

            <MathFormula label="Simplified capacity-based definition">
              SOH ={' '}
              <Fraction
                num={
                  <span>
                    C<sub>current</sub>
                  </span>
                }
                den={
                  <span>
                    C<sub>rated</sub>
                  </span>
                }
              />{' '}
              × 100
            </MathFormula>

            <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              <li>
                <span className="font-mono text-[var(--text-main)]">C_current</span> — Current measured battery capacity.
              </li>
              <li>
                <span className="font-mono text-[var(--text-main)]">C_rated</span> — Original rated battery capacity.
              </li>
              <li className="pt-1 text-[var(--text-muted)]">
                Example: a 100 Ah battery measuring 80 Ah currently has a capacity-based SOH of{' '}
                <span className="font-mono text-[var(--text-main)] tabular-nums">80%</span>.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[var(--text-main)]">
                2. Remaining Useful Life (RUL)
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Estimates how many additional operating cycles remain before a battery crosses a predefined end-of-life (EOL) condition.
              </p>
              <MathFormula label="Complementary horizon definition">
                RUL = N<sub>EOL</sub> − N<sub>current</sub>{' '}
                <span className="text-[var(--text-muted)] text-xs">(cycles)</span>
              </MathFormula>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                Example: if a cell is expected to reach its end-of-life threshold after 500 additional cycles, its predicted RUL is{' '}
                <span className="font-mono text-[var(--text-main)] tabular-nums">500 cycles</span>.
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-main)]">Why predict both:</span>{' '}
              SOH describes the battery&apos;s present condition; RUL estimates its remaining operating life.
            </div>
          </div>
        </div>
      </section>

      {/* C. 7-step Hybrid Pipeline */}
      {project.pipelineSteps && (
        <section className="space-y-4 pt-8 border-t border-[var(--border-subtle)]">
          <div className="text-xs font-mono text-[var(--accent-primary)]">
            C. Proposed 7-stage pipeline
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
            Hybrid TDAN + Tree-Based Prediction Flow
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.pipelineSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-1.5"
              >
                <div className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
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

          <MathFormula
            label="Conceptual TDAN sequence-to-representation mapping"
            note="TDAN extracts temporal degradation representations before handing structured features to Random Forest (baseline) and XGBoost (stronger/final model)."
          >
            Battery sequence → Temporal learning → Attention → Feature representation → RF / XGBoost
          </MathFormula>
        </section>
      )}

      {/* Visual analytics (4 switchable illustrative tabs) */}
      <section className="space-y-3 pt-8 border-t border-[var(--border-subtle)]">
        <div className="text-xs font-mono text-[var(--accent-primary)]">
          Visual theme · Predictive analytics
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
          Degradation, Attention &amp; Residual Views
        </h2>
        <BatteryDegradationChart />
      </section>

      {/* E. Model Evaluation Metrics + Pending Actual Results Table */}
      {project.evaluationMetricsTable && (
        <section className="space-y-6 pt-8 border-t border-[var(--border-subtle)]">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[var(--accent-primary)]">
              E. Model evaluation
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
              Evaluation Metrics &amp; Benchmark Comparison
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
              To keep results scientifically credible, no invented accuracy percentages or metric numbers are displayed here. Only definitions and placeholder result slots are shown until exact experimental outputs are inserted from the repository.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Metric definitions */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--border-subtle)] text-xs font-display font-semibold text-[var(--text-main)]">
                Evaluation Metric Suite
              </div>
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 text-[var(--text-muted)]">
                    <th className="py-2.5 px-4 font-medium w-36">Metric</th>
                    <th className="py-2.5 px-4 font-medium">What it measures</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {project.evaluationMetricsTable.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2.5 px-4 font-mono text-xs text-[var(--text-main)] whitespace-nowrap">
                        {row.metric}
                      </td>
                      <td className="py-2.5 px-4">{row.measures}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Experimental results table (explicitly pending exact numbers) */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="text-xs font-display font-semibold text-[var(--text-main)]">
                  Random Forest vs. XGBoost Results
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  Pending actual logs
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[340px]">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)]/40 text-[var(--text-muted)]">
                      <th className="py-2.5 px-3 font-medium">Model / Target</th>
                      <th className="py-2.5 px-2.5 font-medium text-right">MAE</th>
                      <th className="py-2.5 px-2.5 font-medium text-right">RMSE</th>
                      <th className="py-2.5 px-2.5 font-medium text-right">R²</th>
                      <th className="py-2.5 px-3 font-medium text-right">MAPE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] font-mono tabular-nums text-[var(--text-muted)]">
                    <tr>
                      <td className="py-2.5 px-3 font-sans text-[var(--text-main)]">RF baseline · SOH</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-3 text-right">—</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-sans font-medium text-[var(--accent-primary)]">
                        XGBoost (final) · SOH
                      </td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-3 text-right">—</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-sans text-[var(--text-main)]">RF baseline · RUL</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-3 text-right">—</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-sans font-medium text-[var(--accent-primary)]">
                        XGBoost (final) · RUL
                      </td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-2.5 text-right">—</td>
                      <td className="py-2.5 px-3 text-right">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                XGBoost identified as stronger/final model vs. Random Forest baseline; exact values left blank to avoid fabricated numbers.
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
