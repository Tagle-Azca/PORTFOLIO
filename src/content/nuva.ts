import type { Feature } from './pitwall';

export const NUVA = {
  kicker: 'Chapter 02',
  title: 'NUVA',
  subtitle: 'A catalog for branded merchandise',
  summaryStart: 'A Next.js catalog and merch site built for a Mexican client (',
  clientName: 'NUVA-MX',
  summaryEnd: '), shown here with their approval.',
  stack: 'Next.js and Drizzle ORM',
  features: [
    { title: 'Product catalog', detail: 'Browse by category filters.' },
    { title: 'Promocionales gallery', detail: 'An endless sideways loop of products.' },
    { title: 'Product window sheets', detail: 'Each product opens into its own sheet.' },
    { title: 'Custom typography', detail: 'Set in the client brand voice.' },
  ] satisfies Feature[],
  liveUrl: 'https://www.nuvamerch.com',
  photos: [
    { src: '/nuva/promo-01.webp', alt: 'Person holding a grey insulated lunch bag' },
    { src: '/nuva/promo-02.webp', alt: 'Branded merchandise product photo, number two' },
    { src: '/nuva/promo-03.webp', alt: 'Branded merchandise product photo, number three' },
    { src: '/nuva/promo-04.webp', alt: 'Branded merchandise product photo, number four' },
    { src: '/nuva/promo-05.webp', alt: 'Branded merchandise product photo, number five' },
    { src: '/nuva/promo-06.webp', alt: 'Branded merchandise product photo, number six' },
    { src: '/nuva/promo-07.webp', alt: 'Branded merchandise product photo, number seven' },
    { src: '/nuva/promo-08.webp', alt: 'Branded merchandise product photo, number eight' },
  ],
};
