'use client';

const PILLARS = [
  { n: '01', title: 'Scale', body: '5.6M sq ft. The largest retail and entertainment complex in North America.' },
  { n: '02', title: 'Traffic', body: '40 million annual visitors. 25M out-of-state. 10% international.' },
  { n: '03', title: 'Performance', body: '$800–1,000 sales per sq ft. 95% occupancy. 20 new brands in 2024.' },
  { n: '04', title: 'Platform', body: '400+ annual events. Celebrity appearances. Concerts. Brand activations.' },
];

export default function IntroOverview() {
  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      {/* Left accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold to-transparent opacity-40" />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start lg:items-center">

        {/* Left */}
        <div>
          <p className="t-eyebrow anim-fade-up mb-6">What We Are</p>
          <h2 className="t-title anim-fade-up d-100 mb-6">
            Not a mall.<br />
            <span className="t-subtitle">A city-scale platform.</span>
          </h2>
          <p className="t-body anim-fade-up d-200 max-w-md mb-8">
            Mall of America operates at a scale that defies categorization. It is a destination
            that competes with airports, arenas, and theme parks — and wins. For your brand,
            that means something different than any other retail environment on earth.
          </p>
          <div className="flex items-center gap-4 anim-fade-up d-300">
            <span className="gold-rule" />
            <span className="t-label">8 sections · Interactive presentation</span>
          </div>
        </div>

        {/* Right: pillar cards */}
        <div className="grid grid-cols-2 gap-3">
          {PILLARS.map(({ n, title, body }, i) => (
            <div
              key={n}
              className={`stat-card glass anim-scale-in`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <p className="font-mono text-[9px] tracking-[0.25em] text-gold mb-4 opacity-70">{n}</p>
              <h3 className="font-display text-xl font-medium text-ivory mb-2">{title}</h3>
              <p className="font-sans text-xs text-mist leading-relaxed font-light">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
