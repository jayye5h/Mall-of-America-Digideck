'use client';
import { useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';

export function LeasingHero() {
  return (
    <div className="slide noise overflow-hidden" style={{ background: '#09090a' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 50%, #110f0a 0%, #09090a 100%)' }} />

      <div className="absolute right-0 bottom-0 font-display font-bold text-white/[0.02] select-none leading-none"
        style={{ fontSize: 'clamp(10rem, 28vw, 34rem)' }}>08</div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 08</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          Find Your<br />
          <em className="shimmer not-italic">Space Here.</em>
        </h2>
        <div className="flex items-center gap-5 anim-fade-up d-200 mb-12">
          <span className="gold-rule flex-shrink-0" />
          <p className="t-body max-w-md">
            Whether launching a global flagship, testing a pop-up concept, or expanding your F&B
            footprint — MOA has a leasing path built for your category and your growth strategy.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 anim-fade-up d-300">
          {[['$800–1K', 'Sales/sqft'], ['95%', 'Occupancy'], ['20', 'New Brands 2024'], ['50+', 'Min Sq Ft']].map(([v, l]) => (
            <div key={l} className="border-l border-gold/20 pl-4">
              <p className="font-display text-2xl text-gold font-light">{v}</p>
              <p className="t-label mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PATHS = [
  { id: 'luxury', label: 'Luxury & Premium', rent: '$55+', term: '5–10 yr', desc: 'Flagship positioning in MOA\'s premium corridors alongside Canada Goose, lululemon, and Nordstrom. For brands seeking prestige placement and maximum visibility.', fit: ['Luxury Apparel', 'Jewelry & Watches', 'Premium Beauty', 'Accessories'] },
  { id: 'retail', label: 'Flagship Retail', rent: '$45–55', term: '3–7 yr', desc: 'Test new formats, deepen brand loyalty, and access MOA\'s proven performance environment. Ideal for US flagship launches and experiential retail concepts.', fit: ['Apparel & Footwear', 'Electronics', 'Sporting Goods', 'Home & Lifestyle'] },
  { id: 'fb', label: 'Food & Beverage', rent: '$40–50', term: '3–5 yr', desc: 'Tap into MOA\'s 25% F&B tenant mix and 2.5-hour dwell time. Evening draw, family dining, and fast casual all perform exceptionally here.', fit: ['Fast Casual', 'Full Service', 'Bar & Cocktail', 'Specialty Concept'] },
  { id: 'popup', label: 'Pop-Up & Short-Term', rent: 'Flexible', term: '30–180d', desc: 'Brand activations, seasonal concepts, or market testing. Access one of America\'s highest-traffic retail environments without long-term commitment.', fit: ['Brand Activations', 'Seasonal Retail', 'DTC Brands', 'Art & Culture'] },
];

export function LeasingPaths() {
  const [active, setActive] = useState('retail');
  const current = PATHS.find(p => p.id === active)!;

  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-start lg:items-center">

        {/* Tabs */}
        <div>
          <p className="t-eyebrow anim-fade-up mb-6">Leasing Paths</p>
          <div className="flex flex-col gap-2">
            {PATHS.map(p => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`text-left px-5 py-4 border transition-all duration-200 ${active === p.id
                    ? 'border-gold text-gold bg-gold/8'
                    : 'border-ash/30 text-mist hover:text-pearl hover:border-ash'
                  }`}
              >
                <p className="font-sans text-sm font-medium">{p.label}</p>
                <p className="font-mono text-[9px] tracking-widest uppercase mt-1 opacity-60">{p.rent} / sqft / yr</p>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div key={current.id} className="glass-gold p-10 anim-fade-in">
          <div className="flex items-start justify-between gap-6 mb-6">
            <h3 className="font-display text-3xl font-light text-ivory">{current.label}</h3>
            <div className="text-right flex-shrink-0">
              <p className="font-display text-3xl text-gold font-light">{current.rent}</p>
              <p className="t-label">per sq ft / yr</p>
              <p className="font-display text-xl text-pearl font-light mt-2">{current.term}</p>
              <p className="t-label">typical term</p>
            </div>
          </div>

          <div className="h-px bg-gold/15 mb-6" />
          <p className="t-body mb-8">{current.desc}</p>

          <div className="mb-8">
            <p className="t-eyebrow mb-4">Best Fit For</p>
            <div className="flex flex-wrap gap-2">
              {current.fit.map(tag => (
                <span key={tag} className="chapter-pill active">{tag}</span>
              ))}
            </div>
          </div>

          <button className="btn-primary"><span>Start Leasing Inquiry</span><ArrowRight size={12} /></button>
        </div>
      </div>
    </div>
  );
}

export function LeasingCTA() {
  return (
    <div className="slide bg-obsidian flex items-center overflow-hidden">
      {/* Gold radial glow */}
      <div className="absolute inset-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, #1a1206 0%, #080808 100%)' }} />

      {/* Horizontal lines */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, #b8965a 0, #b8965a 1px, transparent 0, transparent 48px)' }} />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 text-center flex flex-col items-center">

        <p className="t-eyebrow anim-fade-up mb-6">Ready to Begin?</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6 text-center">
          <span className="shimmer">Your brand.<br />Our platform.</span>
        </h2>

        <p className="t-body anim-fade-up d-200 max-w-lg text-center mb-12">
          Our leasing team responds within 24 hours. Tell us your concept and we'll find
          your space in North America's most powerful retail destination.
        </p>

        <div className="flex flex-wrap gap-4 justify-center anim-fade-up d-300 mb-16">
          <button className="btn-primary"><Send size={12} /><span>Start Leasing Inquiry</span></button>
          <button className="btn-ghost"><span>Download Lease Book</span></button>
          <button className="btn-ghost"><span>Request Event Proposal</span></button>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 anim-fade-up d-400">
          <div className="text-center">
            <p className="font-sans text-sm text-pearl font-medium">Leasing</p>
            <p className="font-mono text-[9px] tracking-widest uppercase text-gold mt-1">leasing@mallofamerica.com</p>
          </div>
          <span className="hidden md:block w-px h-6 bg-ash" />
          <div className="text-center">
            <p className="font-sans text-sm text-pearl font-medium">Events & Sponsorship</p>
            <p className="font-mono text-[9px] tracking-widest uppercase text-gold mt-1">partnerships@mallofamerica.com</p>
          </div>
          <span className="hidden md:block w-px h-6 bg-ash" />
          <div className="text-center">
            <p className="font-sans text-sm text-pearl font-medium">mallofamerica.com</p>
            <p className="font-mono text-[9px] tracking-widest uppercase text-mist mt-1">Bloomington, MN · 55425</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ash/30 w-full anim-fade-up d-500">
          <p className="font-mono text-[8px] tracking-[0.25em] uppercase text-mist opacity-40">
            Mall of America® · All rights reserved · Confidential presentation for authorized recipients only
          </p>
        </div>
      </div>
    </div>
  );
}
