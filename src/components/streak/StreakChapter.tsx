'use client';

import { useMotionValue, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { STREAK } from '@/content/streak';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { ChapterShell, type ChapterTheme } from '../ChapterShell';
import { ExternalLink } from '../ExternalLink';
import { Reveal } from '../Reveal';
import { SplitWords } from '../SplitWords';
import { Architecture } from './Architecture';
import { PhoneScreens } from './PhoneScreens';
import { PipelineSteps } from './PipelineSteps';

const THEME: ChapterTheme = { bg: '#070b16', fg: '#eef1fb', muted: '#a6afc9', accent: '#6f95ff' };

export function StreakChapter(): React.JSX.Element {
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const still = useMotionValue(1);
  const progress = reduced ? still : scrollYProgress;

  return (
    <ChapterShell id="streak" theme={THEME} kicker={STREAK.kicker}>
      <div className="px-5 pb-16 pt-10 sm:px-10">
        <h2 id="streak-title" className="text-[clamp(5rem,22vw,20rem)] font-extrabold leading-[0.8] tracking-[-0.05em]">
          <SplitWords text={STREAK.title} />
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="max-w-xl text-xl leading-relaxed sm:text-2xl">{STREAK.summary}</p>
            <ExternalLink href={STREAK.liveUrl} className="mt-8">
              Visit live site
            </ExternalLink>
          </Reveal>
          <Reveal delay={0.1}>
            <Architecture />
          </Reveal>
        </div>
      </div>

      <PhoneScreens />

      <div ref={track} className={reduced ? '' : 'h-[260svh]'}>
        <div className={reduced ? 'px-5 py-16 sm:px-10' : 'sticky top-0 flex h-svh flex-col justify-center px-5 pt-16 sm:px-10'}>
          <p className="mb-10 max-w-xl font-serif text-3xl italic sm:text-4xl">{STREAK.workflowNote}</p>
          <PipelineSteps progress={progress} />
          <p aria-hidden="true" className="mt-10 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            {reduced ? 'Spec-driven, every time' : 'Keep scrolling: spec, plan, code, gate'}
          </p>
        </div>
      </div>
    </ChapterShell>
  );
}
