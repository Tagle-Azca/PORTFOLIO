'use client';

import { motion, useScroll } from 'framer-motion';
import { SECTIONS } from '@/config/sections';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { useActiveSection } from './ActiveSection';

export function Nav(): React.JSX.Element {
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const reduced = usePrefersReducedMotion();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 p-3 sm:p-5">
      <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full border border-white/15 bg-black/60 py-1.5 pl-4 pr-1.5 text-[#ededea] backdrop-blur-md">
        <a href="#top" className="font-mono text-xs font-semibold tracking-widest" aria-label="Andrés Gómez Tagle Azcárraga, back to top">
          AGTA
        </a>
        <p className="hidden font-mono text-xs uppercase tracking-widest text-[#a3a3ab] md:block" aria-hidden="true">
          <span style={{ color: active.accent }}>{active.index}</span> / {active.label}
        </p>
        <nav aria-label="Chapters">
          <ul className="flex items-center">
            {SECTIONS.map((s) => {
              const current = s.id === active.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={current ? 'true' : undefined}
                    aria-label={s.label}
                    className="group flex h-9 min-w-8 items-center justify-center rounded-full px-1.5 font-mono text-[11px] transition-colors hover:bg-white/10 sm:px-2.5"
                    style={current ? { color: s.accent } : { color: '#a3a3ab' }}
                  >
                    <span aria-hidden="true">{s.index}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left"
        style={{ scaleX: reduced ? 1 : scrollYProgress, backgroundColor: active.accent, opacity: reduced ? 0 : 1 }}
      />
    </header>
  );
}
