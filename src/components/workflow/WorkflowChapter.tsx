import { WORKFLOW } from '@/content/workflow';
import { ChapterShell, type ChapterTheme } from '../ChapterShell';
import { Reveal } from '../Reveal';
import { SplitWords } from '../SplitWords';
import { EffortDial } from './EffortDial';
import { Lanes } from './Lanes';

const THEME: ChapterTheme = { bg: '#100c05', fg: '#f6efe2', muted: '#bcae93', accent: '#ffb224' };

export function WorkflowChapter(): React.JSX.Element {
  return (
    <ChapterShell id="workflow" theme={THEME} kicker={WORKFLOW.kicker}>
      <div className="px-5 pb-24 pt-10 sm:px-10">
        <h2 id="workflow-title" className="max-w-6xl font-serif text-[clamp(3rem,9vw,8.5rem)] italic leading-[0.92] tracking-[-0.02em]">
          <SplitWords text={WORKFLOW.title} />
        </h2>
        <Reveal>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{WORKFLOW.summary}</p>
        </Reveal>

        <ol className="mt-16 divide-y divide-white/15 border-y border-white/15">
          {WORKFLOW.principles.map((p, i) => (
            <li key={p.title} className="grid gap-2 py-8 md:grid-cols-[6rem_1.4fr_1fr] md:items-baseline md:gap-8">
              <span className="font-mono text-sm text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
              <Reveal>
                <p className="text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">{p.title}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base text-[var(--muted)]">{p.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 space-y-12">
          <Lanes />
          <EffortDial />
        </div>
      </div>
    </ChapterShell>
  );
}
