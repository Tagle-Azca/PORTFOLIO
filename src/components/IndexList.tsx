import type { Feature } from '@/content/pitwall';

interface IndexListProps {
  items: readonly Feature[];
  label: string;
}

/** A typographic index: big titles, details revealed with a line sweep on hover/focus. */
export function IndexList({ items, label }: IndexListProps): React.JSX.Element {
  return (
    <ol aria-label={label} className="divide-y divide-current/15 border-y border-current/15">
      {items.map((item, i) => (
        <li key={item.title} className="group relative flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6 sm:py-5">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0 bg-[var(--accent)] opacity-[0.12] transition-[width] duration-500 group-hover:w-full" />
          <span className="relative font-mono text-xs text-[var(--muted)]">{String(i + 1).padStart(2, '0')}</span>
          <span className="relative text-3xl font-semibold leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
            {item.title}
          </span>
          <span className="relative text-sm text-[var(--muted)] sm:ml-auto sm:max-w-xs sm:text-right">{item.detail}</span>
        </li>
      ))}
    </ol>
  );
}
