'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';
import { ABOUT } from '@/content/about';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/config/site';
import { useFinePointer } from '@/hooks/useFinePointer';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { ChapterShell, type ChapterTheme } from './ChapterShell';
import { ExternalLink } from './ExternalLink';

const THEME: ChapterTheme = { bg: '#d7ff5c', fg: '#0a0a0b', muted: '#2c3310', accent: '#0a0a0b' };

export function ContactSection(): React.JSX.Element {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const magnetic = fine && !reduced;

  const onMove = (e: PointerEvent<HTMLDivElement>): void => {
    if (!magnetic) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.12);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.2);
  };
  const onLeave = (): void => {
    x.set(0);
    y.set(0);
  };

  return (
    <ChapterShell id="contact" theme={THEME} kicker="Contact">
      <div className="px-5 pb-10 pt-10 sm:px-10" onPointerMove={onMove} onPointerLeave={onLeave}>
        <motion.h2 id="contact-title" style={magnetic ? { x, y } : undefined} className="text-[clamp(4rem,17vw,16rem)] font-extrabold leading-[0.82] tracking-[-0.05em]">
          Let&rsquo;s talk.
        </motion.h2>
        <p className="mt-8 max-w-lg text-xl font-medium">{ABOUT.contactLine}</p>
        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-5 text-base">
          {CONTACT_EMAIL !== '' && (
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="border-b border-current pb-0.5 font-mono text-sm uppercase tracking-widest">
                Email
              </a>
            </li>
          )}
          <li>
            <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
          </li>
          <li>
            <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
          </li>
        </ul>
      </div>
    </ChapterShell>
  );
}
