import { STREAK } from '@/content/streak';

/** Abstract system sketch: one backend, two clients. No product screens or data. */
export function Architecture(): React.JSX.Element {
  return (
    <figure className="m-0" aria-label="Architecture sketch">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-stretch">
        <div className="flex-1 rounded-2xl border border-[var(--accent)] bg-[var(--accent)]/10 p-5">
          <p className="font-display text-4xl font-bold">{STREAK.core}</p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">{STREAK.coreRole}</p>
        </div>
        <div aria-hidden="true" className="self-center font-mono text-2xl text-[var(--muted)] sm:rotate-0">
          →
        </div>
        <ul className="flex flex-1 flex-col gap-3">
          {STREAK.clients.map((c) => (
            <li key={c} className="rounded-2xl border border-white/15 p-4 font-display text-xl font-semibold">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
