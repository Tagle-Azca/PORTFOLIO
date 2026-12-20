'use client';

import type { CSSProperties, ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface MarqueeProps {
  children: ReactNode;
  label: string;
  seconds?: number;
  reverse?: boolean;
  className?: string;
}

/** Endless sideways loop. Pauses on hover/focus; under reduced motion it becomes a scrollable strip. */
export function Marquee({ children, label, seconds = 40, reverse = false, className = '' }: MarqueeProps): React.JSX.Element {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={reduced ? 0 : undefined}
      className={`marquee ${className}`}
      style={{ '--marquee-seconds': `${seconds}s` } as CSSProperties}
    >
      <div className="marquee-track" data-reverse={reverse}>
        <div className="marquee-set">{children}</div>
        <div className="marquee-set" aria-hidden="true" {...{ inert: true }}>
          {children}
        </div>
      </div>
    </div>
  );
}
