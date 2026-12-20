'use client';

import { motion } from 'framer-motion';
import { useRef, type PointerEvent } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Trace {
  name: string;
  d: string;
  color: string;
}

const TRACES: readonly Trace[] = [
  { name: 'Speed', color: 'var(--accent)', d: 'M0 90 C40 90 50 20 90 20 S130 70 160 78 S210 14 260 14 S320 84 350 84 S420 30 470 30 S540 66 600 52' },
  { name: 'Throttle', color: '#ededea', d: 'M0 150 H40 V120 H110 V150 H150 V120 H250 V150 H300 V120 H420 V150 H470 V120 H600' },
  { name: 'Brake', color: '#ffd60a', d: 'M0 190 H100 V172 H114 V190 H290 V172 H304 V190 H460 V172 H474 V190 H600' },
];

/** Original, illustrative telemetry traces that draw themselves; a crosshair follows the pointer. */
export function Telemetry(): React.JSX.Element {
  const reduced = usePrefersReducedMotion();
  const cross = useRef<SVGLineElement>(null);

  const onMove = (e: PointerEvent<SVGSVGElement>): void => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 600;
    cross.current?.setAttribute('x1', String(x));
    cross.current?.setAttribute('x2', String(x));
    cross.current?.setAttribute('opacity', '1');
  };

  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 600 210"
        role="img"
        aria-label="Illustrative telemetry chart with speed, throttle and brake traces"
        className="w-full touch-pan-y"
        onPointerMove={onMove}
        onPointerLeave={() => cross.current?.setAttribute('opacity', '0')}
      >
        {[30, 90, 150, 190].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.08" />
        ))}
        {TRACES.map((t, i) => (
          <motion.path
            key={t.name}
            d={t.d}
            fill="none"
            stroke={t.color}
            strokeWidth="2.5"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 2.2, delay: i * 0.35, ease: 'easeInOut' }}
          />
        ))}
        <line ref={cross} y1="0" y2="210" stroke="var(--accent)" strokeDasharray="3 4" opacity="0" />
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
        {TRACES.map((t) => (
          <span key={t.name} className="flex items-center gap-2">
            <span aria-hidden="true" className="h-0.5 w-4" style={{ backgroundColor: t.color }} />
            {t.name}
          </span>
        ))}
        <span>/ illustrative</span>
      </figcaption>
    </figure>
  );
}
