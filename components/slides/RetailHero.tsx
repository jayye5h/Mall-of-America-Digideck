'use client';

export default function RetailHero() {
  return (
    <div className="slide overflow-hidden noise"
      style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111108 50%, #0f0a05 100%)' }}>

      {/* Diagonal gold stripe */}
      <div className="absolute inset-0 z-[1] opacity-[0.06]"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #b8965a 0, #b8965a 1px, transparent 0, transparent 60px)',
        }} />

      {/* Large chapter number */}
      <div className="absolute right-8 bottom-16 font-display font-bold text-white/[0.025] select-none leading-none z-[1]"
        style={{ fontSize: 'clamp(12rem, 35vw, 40rem)' }}>
        03
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 03</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          Retail<br />
          <em className="shimmer not-italic">Excellence.</em>
        </h2>
        <div className="flex items-center gap-5 anim-fade-up d-200 mb-10">
          <span className="gold-rule" />
          <p className="font-sans text-pearl text-sm font-light max-w-md">
            520+ stores. $800–1,000 sales per sq ft. A curated tenant mix that spans luxury flagships
            to first-to-market experiential concepts.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 anim-fade-up d-300">
          {[
            ['520+', 'Stores'],
            ['95%', 'Occupancy'],
            ['$45–55', 'Base Rent/sqft'],
            ['20', 'New Brands 2024'],
          ].map(([val, lbl]) => (
            <div key={lbl} className="text-center">
              <p className="font-display text-2xl text-gold font-light">{val}</p>
              <p className="t-label mt-1">{lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
