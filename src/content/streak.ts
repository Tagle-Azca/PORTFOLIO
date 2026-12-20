export const STREAK = {
  kicker: 'Chapter 03',
  title: 'Streak',
  summary:
    'A platform for team goals and KPI progress. One Python FastAPI backend is the single source of truth for a Flutter mobile app and a React web app.',
  liveUrl: 'https://streaksalestech.com',
  screensNote: 'Three screens from the mobile app, cropped on purpose. The rest stays private.',
  screens: [
    { src: '/streak/streak-detail.jpg', caption: 'Daily streak', alt: 'Mobile app screen showing a daily completion ring and a monthly streak calendar' },
    { src: '/streak/missions.jpg', caption: 'Missions', alt: 'Mobile app screen showing the daily missions of the week with experience points' },
    { src: '/streak/badges-showcase.jpg', caption: 'Badges', alt: 'Mobile app screen showing a grid of unlockable badges with progress' },
  ],
  clients: ['Flutter mobile', 'React web'],
  core: 'FastAPI',
  coreRole: 'Single source of truth',
  workflowNote:
    'Nothing ships on a hunch. Every change travels the same road, and the last gate does not negotiate.',
  steps: [
    { label: 'Jira ticket', note: 'The ask' },
    { label: 'Approved spec', note: 'What and why' },
    { label: 'Approved plan', note: 'How' },
    { label: 'Code', note: 'Built to the plan' },
    { label: 'Pre-commit gate', note: 'Format, lint, mypy strict, tests' },
  ],
  gateChecks: ['format', 'lint', 'mypy strict'],
  testTarget: 3600,
  testLabel: 'backend tests',
};
