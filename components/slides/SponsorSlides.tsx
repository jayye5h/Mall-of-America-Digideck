'use client';
import { Crown, Award, Handshake, ArrowRight } from 'lucide-react';

export function SponsorHero() {
  return (
    <div className="slide noise overflow-hidden" style={{ background: '#09090a' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 70% at 80% 50%, #111008 0%, #09090a 100%)' }} />

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #b8965a 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="absolute right-0 bottom-0 font-display font-bold text-white/[0.02] select-none leading-none"
        style={{ fontSize: 'clamp(10rem, 28vw, 34rem)' }}>07</div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 07</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          40 Million<br />
          <em className="shimmer not-italic">Impressions.</em>
        </h2>
        <div className="flex items-center gap-5 anim-fade-up d-200 mb-12">
          <span className="gold-rule flex-shrink-0" />
          <p className="t-body max-w-md">
            The Huntington® Bank Rotunda proves it: sponsorship here doesn't place your logo — it
            builds genuine equity in America's most-visited retail destination. 40 million people
            see your brand, year after year.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 anim-fade-up d-300">
          {[['40M+', 'Annual Reach'], ['$98K', 'Median HHI'], ['78%', '$100K+ Shoppers'], ['10%', 'International']].map(([v, l]) => (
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

const TIERS = [
  {
    icon: Crown,
    name: 'Founding Partner',
    level: 'Platinum',
    border: 'border-gold/40',
    accent: 'text-gold',
    bg: 'bg-gold/5',
    perks: ['Exclusive venue naming rights', 'Year-round branded activations', 'Priority event placement', 'Full digital & social integration', 'VIP guest experience programs', 'Custom analytics & data reports'],
  },
  {
    icon: Award,
    name: 'Premier Sponsor',
    level: 'Gold',
    border: 'border-pearl/20',
    accent: 'text-pearl',
    bg: 'bg-white/[0.03]',
    perks: ['Multi-zone brand presence', 'Seasonal activation windows', 'Co-branded events (3–5/yr)', 'Digital signage network access', 'Audience insight data package'],
  },
  {
    icon: Handshake,
    name: 'Brand Partner',
    level: 'Standard',
    border: 'border-ash',
    accent: 'text-mist',
    bg: 'bg-white/[0.02]',
    perks: ['Single-zone brand placement', 'Pop-up activation windows', 'Event co-sponsorship options', 'Basic digital presence'],
  },
];

export function SponsorTiers() {
  return (
    <div className="slide bg-ink flex items-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28">
        <p className="t-eyebrow anim-fade-up mb-4">Partnership Tiers</p>
        <h2 className="t-title anim-fade-up d-100 mb-10">
          Choose your<br /><span className="t-subtitle">level of impact.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-10">
          {TIERS.map(({ icon: Icon, name, level, border, accent, bg, perks }, i) => (
            <div
              key={name}
              className={`border ${border} ${bg} p-8 flex flex-col gap-5 hover:-translate-y-1 transition-all duration-300 anim-scale-in`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="flex items-start justify-between">
                <Icon size={18} className={accent} />
                <span className={`font-mono text-[9px] tracking-widest uppercase ${accent} opacity-60`}>{level}</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-ivory">{name}</h3>
              </div>
              <ul className="space-y-2 flex-1">
                {perks.map(p => (
                  <li key={p} className="flex items-start gap-2 font-sans text-xs text-mist font-light">
                    <span className={`w-0.5 h-0.5 rounded-full flex-shrink-0 mt-1.5 ${accent.replace('text-', 'bg-')}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <button className={`btn-ghost mt-2 justify-center ${level === 'Platinum' ? 'btn-primary' : ''}`}>
                <span>Inquire</span><ArrowRight size={11} />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6 pt-6 border-t border-ash/30 anim-fade-up d-400">
          {[['40M+', 'Reach'], ['2.5hr', 'Dwell'], ['78%', 'Affluent'], ['10%', 'Intl'], ['400+', 'Events'], ['37.8', 'Avg Age']].map(([v, l]) => (
            <div key={l}>
              <p className="font-display text-xl text-gold font-light">{v}</p>
              <p className="t-label mt-1">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
