'use client';

import { useId, useState } from 'react';
import { WORKFLOW } from '@/content/workflow';

/** Principle three made tangible: drag the risk and watch the scrutiny change. */
export function EffortDial(): React.JSX.Element {
  const [level, setLevel] = useState(1);
  const id = useId();
  const current = WORKFLOW.effort[level];

  return (
    <div className="rounded-2xl border border-white/15 p-5 sm:p-8">
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
        Try it: how risky is the change?
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={WORKFLOW.effort.length - 1}
        step={1}
        value={level}
        onChange={(e) => setLevel(Number(e.target.value))}
        aria-valuetext={current.level}
        className="effort-range mt-5 block w-full"
      />
      <div className="mt-2 flex justify-between font-mono text-[11px] uppercase text-[var(--muted)]" aria-hidden="true">
        {WORKFLOW.effort.map((e) => (
          <span key={e.level}>{e.level}</span>
        ))}
      </div>
      <p className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl" aria-live="polite">
        {current.text}
      </p>
      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        {WORKFLOW.effort.map((e, i) => (
          <span key={e.level} className="h-2 flex-1 rounded-full transition-colors duration-500" style={{ backgroundColor: i <= level ? 'var(--accent)' : 'rgba(255,255,255,0.12)' }} />
        ))}
      </div>
    </div>
  );
}
