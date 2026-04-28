'use client';
import Image from 'next/image';

export function EntHero() {
  return (
    <div className="slide noise overflow-hidden" style={{ background: '#08080a' }}>
      <div className="absolute inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse 90% 70% at 60% 50%, #12100a 0%, #08080a 100%)' }} />

      <div className="absolute right-0 bottom-0 font-display font-bold text-white/[0.02] select-none leading-none z-[1]"
        style={{ fontSize: 'clamp(10rem, 28vw, 34rem)' }}>
        04
      </div>

      <div className="absolute inset-0 z-[2] flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 04</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          Beyond<br />
          <em className="shimmer not-italic">Retail.</em>
        </h2>
        <div className="flex items-start gap-5 anim-fade-up d-200 mb-10 max-w-xl">
          <span className="gold-rule mt-2 flex-shrink-0" />
          <p className="t-body">
            MOA's entertainment offer is what separates it from every other mall on earth.
            An indoor theme park. A world-class aquarium. Immersive rides. 4,500+ sea creatures.
            This is why people drive 300 miles to come here.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 anim-fade-up d-300">
          {[
            ['4', 'Major Attractions'],
            ['7 Acres', 'Indoor Theme Park'],
            ['2.5 hrs', 'Avg Dwell w/ Attractions'],
            ['27', 'Rides & Experiences'],
          ].map(([val, lbl]) => (
            <div key={lbl} className="border-l border-gold/20 pl-4">
              <p className="font-display text-2xl text-gold font-light">{val}</p>
              <p className="t-label mt-1">{lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ATTRACTIONS = [
  {
    n: '01',
    name: 'Nickelodeon Universe',
    tag: 'Indoor Theme Park · 7 Acres',
    color: '#c85a1e',
    image: '/nicklodeon.jpg',
    desc: "The largest indoor theme park in the United States. 27 rides including full-size roller coasters, SpongeBob SquarePants adventures, and Avatar Airbender — all under one roof, year-round, regardless of weather.",
    facts: ['27 Rides & Attractions', 'Largest indoor park in US', 'Year-round operation'],
  },
  {
    n: '02',
    name: 'SEA LIFE Minnesota',
    tag: 'Aquarium · 300ft Tunnel',
    color: '#0d5e8a',
    image: '/sealife.jpg',
    desc: "Guests walk through a 300-foot curved underwater tunnel past 4,500+ sea creatures including sharks, rays, and sea turtles. Offers sleepover events, scuba experiences, and private corporate bookings.",
    facts: ['4,500+ Sea Creatures', '300ft curved tunnel', 'Private event available'],
  },
  {
    n: '03',
    name: 'FlyOver America',
    tag: 'Immersive Ride · Full Sensory',
    color: '#6b5a1e',
    image: '/flyover.jpg',
    desc: "A breathtaking flight simulation across America's most iconic landmarks — wind, mist, scent, and motion combined into a 4D experience that guests consistently rate as unmissable.",
    facts: ['4D sensory experience', 'Iconic US landscapes', 'All-ages appeal'],
  },
  {
    n: '04',
    name: 'Crayola Experience',
    tag: 'Interactive · 70+ Activities',
    color: '#8a1e1e',
    image: '/crayosola.jpg',
    desc: "Over 70 hands-on creative activities that turn families into brand ambassadors. This is a destination within a destination — extending dwell time and broadening the audience profile significantly.",
    facts: ['70+ Activities', 'Family demographic driver', 'Extends visit duration'],
  },
];

export function EntAttractions() {
  return (
    <div className="slide bg-ink flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28">
        <p className="t-eyebrow anim-fade-up mb-6">World-Class Attractions</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ATTRACTIONS.map(({ n, name, tag, color, image, desc, facts }, i) => (
            <div
              key={n}
              className="glass group hover:scale-[1.02] transition-all duration-300 p-6 flex flex-col gap-4 cursor-none anim-scale-in relative overflow-hidden"
              style={{
                animationDelay: `${i * 0.1}s`,
                borderColor: `${color}22`,
              }}
            >
              <Image
                src={image}
                alt={name}
                fill
                className="absolute inset-0 object-cover"
                style={{ zIndex: 0 }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(8,8,10,0.92)] to-[rgba(8,8,10,0.85)] z-[0.5]" />
              <div className="relative z-[1]">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] tracking-widest text-mist">{n}</span>
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-0.5"
                    style={{ background: color, boxShadow: `0 0 8px ${color}60` }} />
                </div>
                <div>
                  <p className="font-display text-lg font-medium text-pearl mb-1 leading-snug">{name}</p>
                  <p className="font-mono text-[8px] tracking-widest uppercase mt-1" style={{ color }}>{tag}</p>
                </div>
                <p className="font-sans text-xs text-mist font-light leading-relaxed flex-1">{desc}</p>
                <div className="pt-3 border-t border-ash/30 space-y-1">
                  {facts.map(f => (
                    <div key={f} className="flex items-center gap-2">
                      <span className="w-0.5 h-0.5 rounded-full flex-shrink-0" style={{ background: color }} />
                      <span className="font-mono text-[8px] tracking-widest uppercase text-mist">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
