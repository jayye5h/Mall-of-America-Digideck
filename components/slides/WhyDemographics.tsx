'use client';

const DEMO_BARS = [
  { label: 'HHI $100K+', pct: 78, note: 'Choose MOA as destination' },
  { label: 'Out-of-State', pct: 62, note: 'Of all visitors' },
  { label: 'Repeat Visitors', pct: 71, note: 'Return within 12 months' },
  { label: 'International', pct: 10, note: 'Global reach' },
];

const DEMOS = [
  { val: '$98,180', label: 'Median Household Income' },
  { val: '37.8', label: 'Median Visitor Age' },
  { val: '2.5 hrs', label: 'Avg. Dwell Time w/ Attractions' },
  { val: '$162', label: 'Avg. Spend Per Visit' },
];

export default function WhyDemographics() {
  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      {/* Gold mesh top-right */}
      <div className="absolute top-0 right-0 w-[40%] h-[50%] opacity-[0.04]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg,#b8965a 0,#b8965a 1px,transparent 0,transparent 32px), repeating-linear-gradient(90deg,#b8965a 0,#b8965a 1px,transparent 0,transparent 32px)',
        }} />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">

        {/* Left: bar chart */}
        <div>
          <p className="t-eyebrow anim-fade-up mb-4">Demographics</p>
          <h2 className="t-title anim-fade-up d-100 mb-10">
            An audience<br /><span className="t-subtitle">worth owning.</span>
          </h2>

          <div className="space-y-6">
            {DEMO_BARS.map(({ label, pct, note }, i) => (
              <div key={label} className="anim-fade-up" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-sans text-sm text-pearl font-medium">{label}</span>
                  <span className="font-display text-2xl text-gold font-light">{pct}%</span>
                </div>
                <div className="h-px bg-ash w-full relative overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold-dk to-gold-lt"
                    style={{
                      width: `${pct}%`,
                      animation: `lineGrow 1.2s cubic-bezier(.4,0,.2,1) ${0.3 + i * 0.1}s both`,
                      animationName: 'barGrow',
                    }}
                  />
                </div>
                <p className="font-mono text-[9px] tracking-widest uppercase text-mist mt-1.5">{note}</p>
              </div>
            ))}
          </div>

          <style>{`
            @keyframes barGrow {
              from { width: 0; }
              to   { width: var(--bar-w); }
            }
          `}</style>
        </div>

        {/* Right: stat pills */}
        <div className="grid grid-cols-2 gap-4">
          {DEMOS.map(({ val, label }, i) => (
            <div
              key={label}
              className="glass-gold p-6 anim-scale-in"
              style={{ animationDelay: `${0.2 + i * 0.08}s` }}
            >
              <p className="font-display text-3xl font-light text-gold-lt mb-2">{val}</p>
              <p className="font-sans text-xs text-mist font-light leading-snug">{label}</p>
            </div>
          ))}

          {/* Scarborough source */}
          <div className="col-span-2 border-t border-ash pt-4 mt-2">
            <p className="font-mono text-[8px] tracking-widest uppercase text-mist opacity-50">
              Source: Scarborough Research · MOA Internal Analytics · 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
