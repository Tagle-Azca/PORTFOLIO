'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Stint {
  compound: 'Soft' | 'Medium' | 'Hard';
  laps: number;
}

const COLORS: Record<Stint['compound'], string> = { Soft: '#ff3b30', Medium: '#ffd60a', Hard: '#ededea' };
const PLANS: readonly (readonly Stint[])[] = [
  [{ compound: 'Medium', laps: 22 }, { compound: 'Hard', laps: 30 }],
  [{ compound: 'Soft', laps: 14 }, { compound: 'Medium', laps: 20 }, { compound: 'Hard', laps: 18 }],
  [{ compound: 'Hard', laps: 26 }, { compound: 'Medium', laps: 26 }],
];

/** Illustrative stint bars, one strategy per row, growing from the left. */
export function TireStints(): React.JSX.Element {
  const reduced = usePrefersReducedMotion();
  return (
    <figure className="m-0">
      <div className="space-y-3" role="img" aria-label="Illustrative tire-strategy preview with three stint plans using soft, medium and hard compounds">
        {PLANS.map((plan, row) => (
          <div key={row} className="flex h-7 gap-1">
            {plan.map((s, i) => (
              <motion.div
                key={i}
                className="origin-left rounded-sm"
                style={{ flexGrow: s.laps, backgroundColor: COLORS[s.compound] }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: row * 0.2 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">Tire strategy / illustrative</figcaption>
    </figure>
  );
}
