'use client';
import { ArrowRight } from 'lucide-react';
import { useDeck } from '@/lib/deckContext';

export default function RetailLuxury() {
  const { goNext } = useDeck();
  return (
    <div className="slide overflow-hidden" style={{ background: '#090808' }}>
      {/* Gold gradient panel right */}
      <div className="absolute right-0 top-0 bottom-0 w-[42%] opacity-100"
        style={{ background: 'linear-gradient(135deg, #0d0a06 0%, #1a1208 50%, #0f0c06 100%)' }} />
      <div className="absolute right-[42%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      {/* Decorative circles */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-gold/10" />
      <div className="absolute right-[14%] top-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-gold/8" />

      <div className="absolute inset-0 z-10 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start lg:items-center">

          {/* Left */}
          <div>
            <p className="t-eyebrow anim-fade-up mb-4">Luxury & Flagship</p>
            <h2 className="t-title anim-fade-up d-100 mb-6">
              Flagship<br /><span className="t-subtitle">positioning.</span>
            </h2>
            <p className="t-body anim-fade-up d-200 max-w-sm mb-8">
              MOA's luxury corridor delivers brand positioning that standalone stores cannot replicate.
              Your flagship here isn't just a store — it's a statement visible to 40 million people per year.
            </p>

            <div className="space-y-4 anim-fade-up d-300 mb-10">
              {[
                ['Immersive brand environments', 'Bold design · Exclusive assortments'],
                ['Interactive technology', 'Experiential elements · In-store events'],
                ['Premium adjacencies', 'Canada Goose · lululemon · Nordstrom'],
              ].map(([t, s]) => (
                <div key={t} className="flex items-start gap-3 py-3 border-b border-ash/30">
                  <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-sans text-sm text-pearl font-medium">{t}</p>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-mist mt-0.5">{s}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary anim-fade-up d-400" onClick={goNext}>
              <span>View Entertainment</span><ArrowRight size={12} />
            </button>
          </div>

          {/* Right: pricing card */}
          <div className="flex justify-center anim-scale-in d-200">
            <div className="glass-gold p-10 max-w-xs w-full">
              <p className="t-eyebrow mb-6">Luxury Leasing</p>
              <p className="font-display text-6xl font-light text-gold mb-2">$55+</p>
              <p className="t-label mb-8">Per sq ft / annually</p>
              <div className="space-y-3">
                {['5–10 year terms available', 'Premium corridor placement', 'Co-tenancy protections', 'Flagship incentive packages'].map(f => (
                  <div key={f} className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    <span className="font-sans text-xs text-pearl font-light">{f}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gold/20">
                <p className="font-mono text-[8px] tracking-widest uppercase text-mist">
                  Terms subject to negotiation · Contact leasing team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
