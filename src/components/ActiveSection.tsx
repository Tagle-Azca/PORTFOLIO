'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { SECTIONS, type SectionMeta } from '@/config/sections';

const ActiveSectionContext = createContext<SectionMeta>(SECTIONS[0]);

export function ActiveSectionProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [active, setActive] = useState<SectionMeta>(SECTIONS[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = SECTIONS.find((s) => s.id === entry.target.id);
          if (match) setActive(match);
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return <ActiveSectionContext.Provider value={active}>{children}</ActiveSectionContext.Provider>;
}

export function useActiveSection(): SectionMeta {
  return useContext(ActiveSectionContext);
}
