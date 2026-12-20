'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { STREAK } from '@/content/streak';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const FADE = 'linear-gradient(to bottom, #000 0%, #000 58%, transparent 96%)';
const SHIFTS: ReadonlyArray<readonly [number, number]> = [
  [40, -40],
  [-10, -90],
  [70, -20],
];

interface PhoneProps {
  screen: (typeof STREAK.screens)[number];
  progress: MotionValue<number>;
  shift: readonly [number, number];
  still: boolean;
}

function Phone({ screen, progress, shift, still }: PhoneProps): React.JSX.Element {
  const y = useTransform(progress, [0, 1], [shift[0], shift[1]]);
  return (
    <motion.figure style={still ? undefined : { y }} className="m-0 w-[30%] min-w-0 sm:w-[28%]">
      <div className="overflow-hidden rounded-[1.6rem] border border-[color:var(--fg)]/20 bg-[#0c1224] p-[3px] sm:rounded-[2.2rem] sm:p-1.5">
        <div className="relative aspect-[9/13] overflow-hidden rounded-[1.4rem] sm:rounded-[1.9rem]" style={{ maskImage: FADE, WebkitMaskImage: FADE }}>
          <Image
            src={screen.src}
            alt={screen.alt}
            width={360}
            height={787}
            sizes="(max-width: 640px) 30vw, 22vw"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="pointer-events-none h-auto w-full select-none"
          />
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)] sm:text-xs">{screen.caption}</figcaption>
    </motion.figure>
  );
}

/** A few cropped, faded mobile screens drifting at different speeds. Deliberately partial: the full app is not shown. */
export function PhoneScreens(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <div ref={ref} className="px-5 pb-16 sm:px-10">
      <div className="flex items-start justify-center gap-[4%] pt-6 sm:gap-8">
        {STREAK.screens.map((screen, i) => (
          <Phone key={screen.src} screen={screen} progress={scrollYProgress} shift={SHIFTS[i] ?? [0, 0]} still={reduced} />
        ))}
      </div>
      <p className="mt-10 text-center font-mono text-xs uppercase tracking-widest text-[var(--muted)]">{STREAK.screensNote}</p>
    </div>
  );
}
