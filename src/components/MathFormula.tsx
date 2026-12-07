import type { ReactNode } from 'react';

interface MathFormulaProps {
  label?: string;
  children: ReactNode;
  note?: string;
  accent?: 'green' | 'cyan';
}

/**
 * Clean monograph-style mathematical equation display without thick left borders
 * or raw HTML injection. Supports subtle dark/light optical contrast.
 */
export function MathFormula({
  label,
  children,
  note,
  accent = 'green',
}: MathFormulaProps) {
  return (
    <figure className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 sm:px-5 py-3.5 space-y-2 overflow-x-auto">
      {label && (
        <figcaption
          className={`text-[11px] font-mono ${
            accent === 'cyan'
              ? 'text-[var(--accent-cyan)]'
              : 'text-[var(--accent-primary)]'
          }`}
        >
          {label}
        </figcaption>
      )}
      <div className="font-mono text-sm sm:text-[15px] text-[var(--text-main)] leading-relaxed whitespace-nowrap py-1 tracking-normal">
        {children}
      </div>
      {note && (
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          {note}
        </p>
      )}
    </figure>
  );
}

/** Inline fractional notation helper */
export function Fraction({
  num,
  den,
}: {
  num: ReactNode;
  den: ReactNode;
}) {
  return (
    <span className="inline-flex flex-col items-center align-middle mx-1.5 text-[0.9em] leading-tight">
      <span className="px-1.5 pb-0.5 border-b border-[var(--text-secondary)]">
        {num}
      </span>
      <span className="px-1.5 pt-0.5">{den}</span>
    </span>
  );
}
