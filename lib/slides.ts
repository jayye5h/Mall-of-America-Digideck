export interface Slide {
  id: string;
  component: string;
}

export interface Chapter {
  id: string;
  label: string;
  slides: Slide[];
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    label: 'Welcome',
    slides: [
      { id: 'intro-hero', component: 'IntroHero' },
      { id: 'intro-overview', component: 'IntroOverview' },
    ],
  },
  {
    id: 'why',
    label: 'Why MOA',
    slides: [
      { id: 'why-stats', component: 'WhyStats' },
      { id: 'why-demographics', component: 'WhyDemographics' },
      { id: 'why-location', component: 'WhyLocation' },
    ],
  },
  {
    id: 'retail',
    label: 'Retail',
    slides: [
      { id: 'retail-hero', component: 'RetailHero' },
      { id: 'retail-tenants', component: 'RetailTenants' },
      { id: 'retail-luxury', component: 'RetailLuxury' },
    ],
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    slides: [
      { id: 'ent-hero', component: 'EntHero' },
      { id: 'ent-attractions', component: 'EntAttractions' },
    ],
  },
  {
    id: 'dining',
    label: 'Dining',
    slides: [
      { id: 'dining-hero', component: 'DiningHero' },
      { id: 'dining-concepts', component: 'DiningConcepts' },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    slides: [
      { id: 'events-hero', component: 'EventsHero' },
      { id: 'events-venues', component: 'EventsVenues' },
      { id: 'events-booking', component: 'EventsBooking' },
    ],
  },
  {
    id: 'sponsorship',
    label: 'Sponsorship',
    slides: [
      { id: 'sponsor-hero', component: 'SponsorHero' },
      { id: 'sponsor-tiers', component: 'SponsorTiers' },
    ],
  },
  {
    id: 'leasing',
    label: 'Leasing',
    slides: [
      { id: 'leasing-hero', component: 'LeasingHero' },
      { id: 'leasing-paths', component: 'LeasingPaths' },
      { id: 'leasing-cta', component: 'LeasingCTA' },
    ],
  },
];

export function getTotalSlides(): number {
  return CHAPTERS.reduce((acc, ch) => acc + ch.slides.length, 0);
}

export function getGlobalIndex(chapterIdx: number, slideIdx: number): number {
  let count = 0;
  for (let i = 0; i < chapterIdx; i++) count += CHAPTERS[i].slides.length;
  return count + slideIdx;
}
