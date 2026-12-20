'use client';

import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { useState } from 'react';
import { STREAK } from '@/content/streak';

interface PipelineStepsProps {
  progress: MotionValue<number>;
}

const COUNT_START = 0.62;

/** Five stations along a line that fills with scroll; the last one counts its tests up. */
export function PipelineSteps({ progress }: PipelineStepsProps): React.JSX.Element {
  const fill = useTransform(progress, [0.05, 0.95], [0, 1]);
  const [count, setCount] = useState(0);
  useMotionValueEvent(progress, 'change', (p) => {
    const t = Math.min(1, Math.max(0, (p - COUNT_START) / (0.95 - COUNT_START)));
    setCount(Math.round(STREAK.testTarget * t));
  });
  const last = STREAK.steps.length - 1;

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute bottom-3 left-[11px] top-3 w-px bg-white/15 md:bottom-auto md:left-3 md:right-3 md:top-[11px] md:h-px md:w-auto">
        <motion.div className="h-full w-full origin-top bg-[var(--accent)] md:origin-left" style={{ scaleY: fill }} />
      </div>
      <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
        {STREAK.steps.map((step, i) => (
          <PipelineStep key={step.label} index={i} total={STREAK.steps.length} progress={progress} label={step.label} note={step.note}>
            {i === last && (
              <div className="mt-4">
                <p className="font-display text-5xl font-bold tabular-nums text-[var(--accent)] sm:text-6xl">
                  <span aria-hidden="true">{count >= STREAK.testTarget ? '3,600+' : count.toLocaleString('en-US')}</span>
                  <span className="sr-only">3,600+</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{STREAK.testLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {STREAK.gateChecks.map((c) => (
                    <li key={c} className="rounded-full border border-white/20 px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </PipelineStep>
        ))}
      </ol>
    </div>
  );
}

interface PipelineStepProps {
  index: number;
  total: number;
  progress: MotionValue<number>;
  label: string;
  note: string;
  children?: React.ReactNode;
}

function PipelineStep({ index, total, progress, label, note, children }: PipelineStepProps): React.JSX.Element {
  const at = 0.05 + (0.9 * index) / (total - 1);
  const lit = useTransform(progress, [at - 0.04, at], [0.35, 1]);
  const dot = useTransform(progress, [at - 0.04, at], ['rgba(255,255,255,0.2)', '#6f95ff']);
  return (
    <motion.li style={{ opacity: lit }} className="relative pl-10 md:pl-0 md:pt-10">
      <motion.span aria-hidden="true" style={{ backgroundColor: dot }} className="absolute left-0 top-1 h-6 w-6 rounded-full border-4 border-[#070b16] md:top-0" />
      <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{String(index + 1).padStart(2, '0')}</p>
      <p className="text-2xl font-bold leading-tight tracking-tight">{label}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">{note}</p>
      {children}
    </motion.li>
  );
}
