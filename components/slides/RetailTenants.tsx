'use client';
import { useState } from 'react';

const CATS = ['All', 'Luxury', 'Flagship', 'F&B', 'Experiential'];
const TENANTS = [
  { name: 'Nordstrom', cat: 'Flagship', tier: 'Anchor' },
  { name: "Macy's", cat: 'Flagship', tier: 'Anchor' },
  { name: 'Canada Goose', cat: 'Luxury', tier: 'Luxury' },
  { name: 'lululemon', cat: 'Flagship', tier: 'Premium' },
  { name: 'Carhartt', cat: 'Flagship', tier: 'Premium' },
  { name: 'Nordstrom Rack', cat: 'Flagship', tier: 'Standard' },
  { name: 'Fabletics', cat: 'Flagship', tier: 'Premium' },
  { name: 'Toys "R" Us', cat: 'Flagship', tier: 'Standard' },
  { name: 'H&M', cat: 'Flagship', tier: 'Standard' },
  { name: 'Barnes & Noble', cat: 'Flagship', tier: 'Standard' },
  { name: 'Sea Life Aquarium', cat: 'Experiential', tier: 'Anchor' },
  { name: 'Crayola Experience', cat: 'Experiential', tier: 'Anchor' },
  { name: 'M&M\'s Store', cat: 'Experiential', tier: 'Premium' },
  { name: 'Twin City Grill', cat: 'F&B', tier: 'Premium' },
  { name: 'Shake Shack', cat: 'F&B', tier: 'Standard' },
  { name: 'Gordon Biersch', cat: 'F&B', tier: 'Standard' },
];

const TIER_STYLE: Record<string, string> = {
  Anchor: 'border-gold/40 text-gold',
  Luxury: 'border-gold-lt/50 text-gold-lt',
  Premium: 'border-pearl/30 text-pearl',
  Standard: 'border-ash text-mist',
};

export default function RetailTenants() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? TENANTS : TENANTS.filter(t => t.cat === active);

  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-[320px_1fr] gap-8 lg:gap-16 items-start lg:items-center">

        {/* Left */}
        <div>
          <p className="t-eyebrow anim-fade-up mb-4">Tenant Portfolio</p>
          <h2 className="t-title anim-fade-up d-100 mb-6">
            The right<br /><span className="t-subtitle">neighbors.</span>
          </h2>
          <p className="t-body anim-fade-up d-200 mb-8">
            Your brand sits alongside the world's most recognized names in a curated environment
            that elevates every tenant — and drives serious commercial performance.
          </p>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 anim-fade-up d-300">
            {CATS.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`chapter-pill transition-all duration-200 ${active === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="t-label mt-6 anim-fade-up d-400">
            Showing {filtered.length} of {TENANTS.length} featured · 520+ total
          </p>
        </div>

        {/* Right: grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[65vh] overflow-hidden">
          {filtered.map((t, i) => (
            <div
              key={t.name}
              className={`border glass p-4 hover:-translate-y-0.5 transition-all duration-200 ${TIER_STYLE[t.tier]}`}
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <p className="font-sans text-sm font-medium text-pearl truncate">{t.name}</p>
              <p className="font-mono text-[8px] tracking-widest uppercase mt-1 opacity-60">{t.tier}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
