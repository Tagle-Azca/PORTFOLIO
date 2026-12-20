'use client';

import { SPA_LAYOUT } from '@/content/spaLayout';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { buildTrackGeometry } from '@/lib/trackPath';

const WIDTH = 420;
const HEIGHT = 260;
const TRACK = buildTrackGeometry(SPA_LAYOUT, WIDTH, HEIGHT);

/** Circuit de Spa-Francorchamps from real coordinates. The full outline stays visible; only the start dot (white) and the lapping car (red) mark it, with no moving trail. */
export function TrackLap(): React.JSX.Element {
  const reduced = usePrefersReducedMotion();
  const [sx, sy] = TRACK.start;
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Animated map of Circuit de Spa-Francorchamps: a car dot laps the real track layout" className="w-full">
        <path d={TRACK.d} fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="12" strokeLinejoin="round" />
        <path d={TRACK.d} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 5" />
        <circle r="6" fill="var(--accent)" cx={reduced ? sx : undefined} cy={reduced ? sy : undefined}>
          {!reduced && <animateMotion dur="9s" repeatCount="indefinite" path={TRACK.d} />}
        </circle>
        <circle cx={sx} cy={sy} r="3" fill="#ffffff" />
      </svg>
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
        Spa-Francorchamps / layout: bacinger/f1-circuits
      </figcaption>
    </figure>
  );
}
