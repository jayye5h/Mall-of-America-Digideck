'use client';

export function DiningHero() {
  return (
    <div className="slide noise overflow-hidden" style={{ background: '#090807' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 60%, #120e08 0%, #090807 100%)' }} />

      <div className="absolute right-0 bottom-0 font-display font-bold text-white/[0.02] select-none leading-none"
        style={{ fontSize: 'clamp(10rem, 28vw, 34rem)' }}>
        05
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-4xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 05</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          Dining as<br />
          <em className="shimmer not-italic">Destination.</em>
        </h2>
        <div className="flex items-center gap-5 anim-fade-up d-200 mb-10">
          <span className="gold-rule flex-shrink-0" />
          <p className="t-body max-w-md">
            25% of MOA's tenant mix is food and beverage — not an afterthought, but a core driver
            of dwell time, return visits, and evening traffic that compounds every retail performance metric.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 anim-fade-up d-300">
          {[['175+', 'F&B Concepts'], ['25%', 'Of Tenant Mix'], ['18hrs', 'Daily Operation'], ['$38', 'Avg F&B Spend']].map(([v, l]) => (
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

const CONCEPTS = [
  { name: 'Twin City Grill', type: 'American Fine Dining', note: 'Evening destination, power-lunch staple' },
  { name: 'Cantina #1', type: 'Modern Mexican', note: 'Craft cocktails · High-energy atmosphere' },
  { name: 'Crave Restaurant', type: 'American Fusion', note: 'Upscale casual · Bar scene' },
  { name: 'Gordon Biersch', type: 'Brewery Restaurant', note: 'Craft beer · Made-from-scratch menu' },
  { name: 'Shake Shack', type: 'Premium Fast Casual', note: 'High-volume · Brand recognition' },
  { name: 'The Toasted Barrel', type: 'Craft Cocktail Bar', note: 'Evening draw · Whiskey focus' },
];

export function DiningConcepts() {
  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]"
        style={{ backgroundImage: 'repeating-linear-gradient(135deg, #b8965a 0, #b8965a 1px, transparent 0, transparent 40px)' }} />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-[380px_1fr] gap-8 lg:gap-16 items-start lg:items-center">

        <div>
          <p className="t-eyebrow anim-fade-up mb-4">F&B Concepts</p>
          <h2 className="t-title anim-fade-up d-100 mb-6">
            Every meal<br /><span className="t-subtitle">extends the visit.</span>
          </h2>
          <p className="t-body anim-fade-up d-200 mb-8 max-w-sm">
            Visit duration extends from 50 minutes to 2.5 hours when guests engage with dining.
            Every F&B tenant here is an investment in the dwell time that makes every other tenant perform better.
          </p>

          <div className="border-l-2 border-gold/30 pl-6 anim-fade-up d-300 mb-8">
            <p className="font-display text-xl italic text-pearl leading-snug">
              "Guests who dine at MOA spend 40% more on retail than those who don't."
            </p>
            <p className="t-label mt-3 text-gold">— MOA Visitor Analytics</p>
          </div>

          <div className="flex flex-wrap gap-2 anim-fade-up d-400">
            {['Fast Casual', 'Full Service', 'Bar & Cocktail', 'Food Hall', 'Specialty'].map(tag => (
              <span key={tag} className="chapter-pill">{tag}</span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {CONCEPTS.map(({ name, type, note }, i) => (
            <div
              key={name}
              className="flex items-center justify-between glass p-5 group hover:border-gold/20 transition-all duration-200 anim-slide-r"
              style={{ animationDelay: `${0.1 + i * 0.08}s` }}
            >
              <div>
                <p className="font-sans text-sm font-medium text-pearl">{name}</p>
                <p className="font-mono text-[8px] tracking-widest uppercase text-mist mt-1">{note}</p>
              </div>
              <span className="font-mono text-[9px] tracking-widest uppercase text-gold opacity-60 text-right max-w-[140px]">
                {type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
