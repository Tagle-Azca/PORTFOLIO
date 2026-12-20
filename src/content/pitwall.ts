export interface Feature {
  title: string;
  detail: string;
}

export const PITWALL = {
  kicker: 'Chapter 01',
  title: 'Pitwall Intelligence',
  summary:
    'A race-weekend companion for Formula 1: a React frontend on an Express API, backed by three databases that each do the job they are best at.',
  data: [
    { name: 'MongoDB', role: 'Race history' },
    { name: 'Cassandra', role: 'Telemetry' },
    { name: 'Dgraph', role: 'Driver relationship graphs' },
  ],
  features: [
    { title: 'Home dashboard', detail: 'The weekend at a glance.' },
    {
      title: 'Next race',
      detail: 'Countdown, weekend schedule, circuit map and a tire-strategy preview.',
    },
    { title: 'Standings', detail: 'Drivers and constructors, always current.' },
    { title: 'Rivalries', detail: 'Driver relationships explored as a graph.' },
    { title: 'Season calendar', detail: 'Every round, one scroll.' },
    { title: 'Driver headshots', detail: 'Faces next to every name.' },
    { title: 'Champion state', detail: 'The interface changes once the title is locked.' },
    { title: 'Live timing', detail: 'Behind a feature flag.' },
  ] satisfies Feature[],
  quality: 'Vitest and Playwright tests, run in CI.',
  links: [
    { label: 'Live site', href: 'https://pitwall-intelligence.com' },
    { label: 'Frontend repo', href: 'https://github.com/Tagle-Azca/f1-platform' },
    { label: 'API repo', href: 'https://github.com/Tagle-Azca/f1Backend' },
  ],
};
