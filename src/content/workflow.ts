export const WORKFLOW = {
  kicker: 'Chapter 04',
  title: 'A workflow for working with AI agents',
  summary:
    'I designed my own multi-agent workflow for Claude Code and shared it with several developers. They report it saves time and tokens per session. The idea fits in three sentences.',
  principles: [
    {
      title: 'The builder never verifies its own work.',
      detail: 'Whoever writes the code is the last one allowed to declare it done.',
    },
    {
      title: 'Acceptance criteria come first.',
      detail: 'Done is defined before a single line is written, not discovered afterwards.',
    },
    {
      title: 'Effort scales with risk.',
      detail: 'A typo fix and a payments change should not get the same ceremony.',
    },
  ],
  criteria: ['Behaves as specified', 'Edge cases handled', 'Checks pass', 'Nothing else broke'],
  effort: [
    { level: 'Low risk', text: 'A light pass. Quick and cheap.' },
    { level: 'Medium risk', text: 'A standard pass with independent review.' },
    { level: 'High risk', text: 'Full independent verification against every criterion.' },
  ],
};
