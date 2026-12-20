'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HERO } from '@/content/hero';
import { SITE_LOCATION, SITE_ROLE } from '@/config/site';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { HeroName } from './HeroName';
import { Marquee } from './Marquee';
import { Reveal } from './Reveal';

export function Hero(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0.15]);

  return (
    <section id="top" ref={ref} aria-label="Introduction" className="relative flex min-h-svh flex-col justify-end overflow-clip bg-[#0a0a0b] pt-28">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <motion.div style={{ y: drift, opacity: fade }} className="relative px-5 sm:px-10">
        <p className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.3em] text-[#a3a3ab]">
          <span className="text-[#d7ff5c]">●</span>
          <span>{SITE_ROLE}</span>
          <span aria-hidden="true">/</span>
          <span>{SITE_LOCATION}</span>
        </p>
        <HeroName />
        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <Reveal>
            <p className="font-serif text-4xl italic leading-[1.05] sm:text-6xl">
              {HERO.headline} <span className="text-[#d7ff5c]">{HERO.headlineAccent}</span>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-md text-base leading-relaxed text-[#a3a3ab]">{HERO.intro}</p>
          </Reveal>
        </div>
      </motion.div>
      <div className="relative mt-12 border-t border-white/15 py-4">
        <Marquee label="Technologies" seconds={30}>
          {HERO.ticker.map((word) => (
            <span key={word} className="flex shrink-0 items-center gap-8 pr-8 font-serif text-3xl italic text-[#ededea] sm:text-5xl">
              {word}
              <span aria-hidden="true" className="font-mono text-xl not-italic text-[#d7ff5c] sm:text-3xl">{'</>'}</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
