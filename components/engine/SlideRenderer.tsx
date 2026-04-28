'use client';
import dynamic from 'next/dynamic';

import IntroHero from '@/components/slides/IntroHero';
import IntroOverview from '@/components/slides/IntroOverview';
import WhyStats from '@/components/slides/WhyStats';
import WhyDemographics from '@/components/slides/WhyDemographics';
import WhyLocation from '@/components/slides/WhyLocation';
import RetailHero from '@/components/slides/RetailHero';
import RetailTenants from '@/components/slides/RetailTenants';
import RetailLuxury from '@/components/slides/RetailLuxury';
import { EntHero, EntAttractions } from '@/components/slides/EntSlides';
import { DiningHero, DiningConcepts } from '@/components/slides/DiningSlides';
import { EventsHero, EventsVenues, EventsBooking } from '@/components/slides/EventsSlides';
import { SponsorHero, SponsorTiers } from '@/components/slides/SponsorSlides';
import { LeasingHero, LeasingPaths, LeasingCTA } from '@/components/slides/LeasingSlides';

const MAP: Record<string, React.ComponentType> = {
  IntroHero,
  IntroOverview,
  WhyStats,
  WhyDemographics,
  WhyLocation,
  RetailHero,
  RetailTenants,
  RetailLuxury,
  EntHero,
  EntAttractions,
  DiningHero,
  DiningConcepts,
  EventsHero,
  EventsVenues,
  EventsBooking,
  SponsorHero,
  SponsorTiers,
  LeasingHero,
  LeasingPaths,
  LeasingCTA,
};

export default function SlideRenderer({ component }: { component: string }) {
  const Component = MAP[component];
  if (!Component) return (
    <div className="slide bg-obsidian flex items-center justify-center">
      <p className="t-eyebrow text-crimson">Slide not found: {component}</p>
    </div>
  );
  return <Component />;
}
