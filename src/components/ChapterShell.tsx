import type { CSSProperties, ReactNode } from 'react';

export interface ChapterTheme {
  bg: string;
  fg: string;
  muted: string;
  accent: string;
}

interface ChapterShellProps {
  id: string;
  theme: ChapterTheme;
  kicker: string;
  children: ReactNode;
  className?: string;
}

/** One full chapter: takes over the page with its own palette via CSS variables. */
export function ChapterShell({ id, theme, kicker, children, className = '' }: ChapterShellProps): React.JSX.Element {
  const style = {
    '--bg': theme.bg,
    '--fg': theme.fg,
    '--muted': theme.muted,
    '--accent': theme.accent,
    '--ring': theme.fg,
  } as CSSProperties;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative isolate overflow-clip bg-[var(--bg)] text-[var(--fg)] ${className}`}
      style={style}
    >
      <p className="px-5 pt-24 font-mono text-xs uppercase tracking-[0.3em] text-[var(--muted)] sm:px-10 sm:pt-28">
        <span className="text-[var(--accent)]">●</span> {kicker}
      </p>
      {children}
    </section>
  );
}
