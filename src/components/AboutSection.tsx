import { ABOUT } from '@/content/about';
import { ChapterShell, type ChapterTheme } from './ChapterShell';
import { Reveal } from './Reveal';
import { SplitWords } from './SplitWords';

const THEME: ChapterTheme = { bg: '#0a0a0b', fg: '#ededea', muted: '#a3a3ab', accent: '#d7ff5c' };

export function AboutSection(): React.JSX.Element {
  return (
    <ChapterShell id="about" theme={THEME} kicker="About and stack" className="border-t border-white/10">
      <div className="grid gap-14 px-5 pb-24 pt-10 sm:px-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="about-title" className="text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
            <SplitWords text={ABOUT.title} />
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-[var(--muted)]">
            {ABOUT.paragraphs.map((p) => (
              <Reveal key={p}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <dl className="space-y-8 lg:pt-6">
          {ABOUT.stack.map((g) => (
            <Reveal key={g.group}>
              <dt className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--accent)]">{g.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/20 px-4 py-2 text-lg transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
                    {item}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </ChapterShell>
  );
}
