'use client';
import { useEffect, useRef, useState } from 'react';

function Counter({ target, suffix = '', decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef(false);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    const dur = 1800;
    const step = target / (dur / 16);
    let curr = 0;
    const t = setInterval(() => {
      curr = Math.min(curr + step, target);
      setVal(parseFloat(curr.toFixed(decimals ?? 0)));
      if (curr >= target) clearInterval(t);
    }, 16);
    return () => {
      clearInterval(t);
      ref.current = false;
    };
  }, [target, decimals]);

  return <>{decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()}{suffix}</>;
}

const STATS = [
  { value: 40, suffix: 'M+', label: 'Annual Visitors', sub: 'More than Disney World' },
  { value: 5.6, suffix: 'M', label: 'Square Feet', sub: 'Largest in North America', decimals: 1 },
  { value: 520, suffix: '+', label: 'Stores & Restaurants', sub: 'Across all categories' },
  { value: 95, suffix: '%', label: 'Occupancy Rate', sub: '2024 average' },
  { value: 1, suffix: 'B+', label: 'Cumulative Visitors', sub: 'Since opening in 1992' },
  { value: 400, suffix: '+', label: 'Annual Events', sub: 'Concerts · Launches · More' },
];

export default function WhyStats() {
  return (
    <div className="slide bg-ink overflow-hidden flex items-center">
      {/* BG number watermark */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display font-bold text-white/[0.02] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(10rem, 30vw, 32rem)' }}
      >
        MOA
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28">
        <p className="t-eyebrow anim-fade-up mb-4">The Numbers</p>
        <h2 className="t-title anim-fade-up d-100 mb-16">
          Scale that<br /><span className="t-subtitle">speaks for itself.</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-12">
          {STATS.map(({ value, suffix, label, sub, decimals }, i) => (
            <div key={label} className={`anim-fade-up`} style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <div className="t-stat mb-2">
                <Counter target={value} suffix={suffix} decimals={decimals ?? 0} />
              </div>
              <span className="gold-rule block mb-3" />
              <p className="font-sans text-sm text-pearl font-medium">{label}</p>
              <p className="font-mono text-[9px] tracking-widest uppercase text-mist mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
