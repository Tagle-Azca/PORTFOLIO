import Image from 'next/image';
import { NUVA } from '@/content/nuva';
import { ChapterShell, type ChapterTheme } from '../ChapterShell';
import { ExternalLink } from '../ExternalLink';
import { IndexList } from '../IndexList';
import { Marquee } from '../Marquee';
import { Reveal } from '../Reveal';
import { SplitWords } from '../SplitWords';

/** NUVA's own palette: pale lime paper, near-black ink, orange smile (from the brand files). */
const THEME: ChapterTheme = { bg: '#e2e9a4', fg: '#1d1f20', muted: '#3d4130', accent: '#c4481f' };

export function NuvaChapter(): React.JSX.Element {
  return (
    <ChapterShell id="nuva" theme={THEME} kicker={NUVA.kicker}>
      <div className="relative px-5 pb-10 pt-10 sm:px-10">
        <Image
          src="/nuva/sello.png"
          alt=""
          width={507}
          height={520}
          sizes="(max-width: 640px) 120px, 200px"
          className="nuva-seal absolute right-4 top-4 w-[110px] sm:right-10 sm:w-[200px]"
        />
        <h2 id="nuva-title" className="font-nuva text-[clamp(6rem,26vw,24rem)] font-black leading-[0.78] tracking-[-0.05em]">
          <SplitWords text={NUVA.title} />
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="font-nuva text-3xl font-bold leading-tight sm:text-5xl">{NUVA.subtitle}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-[var(--muted)]">
              {NUVA.summaryStart}
              <a
                href={NUVA.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--fg)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                {NUVA.clientName}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {NUVA.summaryEnd} Built with {NUVA.stack}.
            </p>
          </Reveal>
        </div>
      </div>

      <Marquee label="Gallery of NUVA promotional products" seconds={55} className="py-6">
        {NUVA.photos.map((p) => (
          <div key={p.src} className="relative mr-4 h-[46vh] shrink-0 overflow-hidden rounded-[2rem] sm:mr-6 sm:h-[56vh]" style={{ aspectRatio: '2 / 3' }}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 30vh, 38vh" className="object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        ))}
      </Marquee>

      <div className="px-5 pb-24 pt-12 sm:px-10">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-[var(--muted)]">What is inside</p>
          <IndexList items={NUVA.features} label="NUVA features" />
        </Reveal>
        <ExternalLink href={NUVA.liveUrl} className="mt-10">
          Visit live site
        </ExternalLink>
        <Image src="/nuva/logo.png" alt="NUVA logo" width={800} height={211} sizes="180px" className="mt-10 w-[140px] sm:w-[180px]" />
      </div>
    </ChapterShell>
  );
}
