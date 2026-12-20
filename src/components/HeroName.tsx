'use client';

import { useEffect, useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const LINES: readonly string[] = ['ANDRÉS', 'GÓMEZ TAGLE', 'AZCÁRRAGA'];
const BASE_WEIGHT = 300;
const MAX_WEIGHT = 800;
const RADIUS = 320;

/** The name is set in a variable font; each letter thickens as the cursor nears it. */
export function HeroName(): React.JSX.Element {
  const letters = useRef<HTMLSpanElement[]>([]);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onMove = (e: PointerEvent): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of letters.current) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const t = Math.max(0, 1 - d / RADIUS);
          el.style.fontVariationSettings = `'wght' ${Math.round(BASE_WEIGHT + (MAX_WEIGHT - BASE_WEIGHT) * t)}, 'wdth' ${Math.round(75 + 25 * t)}`;
        }
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const nodes = letters.current;
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      for (const el of nodes) el.style.fontVariationSettings = '';
    };
  }, [enabled]);

  let count = 0;
  return (
    <h1 className="hero-name font-display text-[clamp(2.9rem,11.4vw,12rem)] leading-[0.98] tracking-[-0.04em]">
      <span className="sr-only">Andrés Gómez Tagle Azcárraga</span>
      <span aria-hidden="true">
        {LINES.map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {Array.from(line).map((ch, i) => {
              const index = count++;
              return (
                <span
                  key={`${ch}-${i}`}
                  ref={(el) => {
                    if (el) letters.current[index] = el;
                  }}
                  className="hero-letter inline-block"
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}
