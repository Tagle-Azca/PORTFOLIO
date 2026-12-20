'use client';

import { motion } from 'framer-motion';
import { WORKFLOW } from '@/content/workflow';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Builder lane and verifier lane never merge; both meet at a checklist that ticks off. */
export function Lanes(): React.JSX.Element {
  const reduced = usePrefersReducedMotion();
  const view = { once: true, margin: '0px 0px -20% 0px' } as const;

  return (
    <figure className="m-0 grid gap-8 md:grid-cols-[1.6fr_1fr] md:items-center" aria-label="Diagram: a builder lane and a separate verifier lane meet at an acceptance-criteria checklist">
      <div className="space-y-4">
        <div className="rounded-2xl border border-white/15 p-4">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">Lane A / Builder</p>
          <div className="relative h-10 rounded-full bg-white/5">
            <motion.div
              aria-hidden="true"
              className="absolute left-1 top-1 flex h-8 items-center rounded-full bg-[var(--fg)] px-4 font-mono text-[11px] font-semibold uppercase text-[var(--bg)]"
              initial={reduced ? false : { left: '0.25rem' }}
              whileInView={{ left: 'calc(100% - 7rem)' }}
              viewport={view}
              transition={{ duration: 1.6, delay: 0.8, ease: EASE }}
            >
              Hands off
            </motion.div>
          </div>
        </div>
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">- - never the same lane - -</p>
        <div className="rounded-2xl border border-[var(--accent)]/50 p-4">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">Lane B / Verifier</p>
          <div className="relative h-10 overflow-hidden rounded-full bg-white/5">
            <motion.div
              aria-hidden="true"
              className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-80"
              initial={reduced ? false : { left: '-25%' }}
              whileInView={{ left: '100%' }}
              viewport={view}
              transition={{ duration: 1.8, delay: 2.4, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white/5 p-5">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">Acceptance criteria, set first</p>
        <ul className="space-y-3">
          {WORKFLOW.criteria.map((c, i) => (
            <motion.li
              key={c}
              className="flex items-center gap-3 text-lg font-medium"
              initial={reduced ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={view}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/40" aria-hidden="true">
                <motion.svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 text-[var(--accent)]"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={view}
                  transition={{ duration: 0.35, delay: 3.2 + i * 0.4 }}
                >
                  <motion.path d="M3 10.5 8 15.5 17 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </span>
              {c}
            </motion.li>
          ))}
        </ul>
        <p className="sr-only">All criteria are checked by the verifier, never by the builder.</p>
      </div>
    </figure>
  );
}
