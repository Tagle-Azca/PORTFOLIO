export interface SectionMeta {
  id: string;
  label: string;
  index: string;
  accent: string;
}

export const SECTIONS: readonly SectionMeta[] = [
  { id: 'top', label: 'Intro', index: '00', accent: '#d7ff5c' },
  { id: 'pitwall', label: 'Pitwall', index: '01', accent: '#ff3b30' },
  { id: 'nuva', label: 'NUVA', index: '02', accent: '#d95f35' },
  { id: 'streak', label: 'Streak', index: '03', accent: '#6f95ff' },
  { id: 'workflow', label: 'Workflow', index: '04', accent: '#ffb224' },
  { id: 'about', label: 'About', index: '05', accent: '#d7ff5c' },
  { id: 'contact', label: 'Contact', index: '06', accent: '#d7ff5c' },
];
