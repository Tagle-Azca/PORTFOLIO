'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { PITWALL } from '@/content/pitwall';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { ChapterShell, type ChapterTheme } from '../ChapterShell';
import { ExternalLink } from '../ExternalLink';
import { IndexList } from '../IndexList';
import { Reveal } from '../Reveal';
import { SplitWords } from '../SplitWords';
import { Telemetry } from './Telemetry';
import { TireStints } from './TireStints';
import { TrackLap } from './TrackLap';

const THEME: ChapterTheme = { bg: '#0d0607', fg: '#f4eded', muted: '#b9a7a7', accent: '#ff3b30' };

export function PitwallChapter(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['10%', '-35%']);

  return (
    <ChapterShell id="pitwall" theme={THEME} kicker={PITWALL.kicker}>
      <div ref={ref} className="relative">
        <motion.p
          aria-hidden="true"
          style={{ x, WebkitTextStroke: '2px rgba(255,59,48,0.35)' }}
          className="pointer-events-none absolute left-0 top-10 whitespace-nowrap font-display text-[28vw] font-extrabold leading-none text-transparent"
        >
          PITWALL PITWALL
        </motion.p>
        <div className="relative grid min-h-svh content-center gap-10 px-5 py-16 sm:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="pitwall-title" className="text-[clamp(3rem,8vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
              <SplitWords text={PITWALL.title} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--muted)]">{PITWALL.summary}</p>
            </Reveal>
          </div>
          <div className="space-y-6 rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-sm sm:p-8">
            <TrackLap />
            <Telemetry />
          </div>
        </div>

        <div className="relative px-5 py-16 sm:px-10">
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Three databases, three jobs</h3>
          </Reveal>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
            {PITWALL.data.map((db) => (
              <li key={db.name} className="bg-[#0d0607] p-6 transition-colors hover:bg-[#1a0a0b] sm:p-8">
                <p className="text-4xl font-bold tracking-tight sm:text-5xl">{db.name}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">{db.role}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid gap-12 px-5 pb-24 pt-8 sm:px-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <IndexList items={PITWALL.features} label="Pitwall features" />
          </Reveal>
          <div className="space-y-10">
            <TireStints />
            <p className="font-mono text-xs uppercase leading-relaxed tracking-widest text-[var(--muted)]">
              <span className="text-[var(--accent)]">●</span> {PITWALL.quality}
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {PITWALL.links.map((l) => (
                <li key={l.href}>
                  <ExternalLink href={l.href}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ChapterShell>
  );
}
