'use client';

import { useEffect, useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useActiveSection } from './ActiveSection';

/** A soft spotlight that trails the pointer and takes the active chapter's accent. */
export function CursorGlow(): React.JSX.Element | null {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const { accent } = useActiveSection();
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onMove = (e: PointerEvent): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('transform', `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-[520px] w-[520px] rounded-full opacity-[0.16] mix-blend-screen transition-[background] duration-700"
      style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 65%)` }}
    />
  );
}
