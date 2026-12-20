import { SITE_LOCATION, SITE_NAME } from '@/config/site';

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="flex flex-wrap justify-between gap-2 bg-[#d7ff5c] px-5 py-5 font-mono text-[11px] uppercase tracking-widest text-[#0a0a0b] sm:px-10">
      <span>{SITE_NAME}</span>
      <span>{SITE_LOCATION}</span>
    </footer>
  );
}
