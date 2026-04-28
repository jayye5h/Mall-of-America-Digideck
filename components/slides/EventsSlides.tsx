'use client';
import Image from 'next/image';
import { Mic2, ShoppingBag, Building2, Star, ArrowRight } from 'lucide-react';

export function EventsHero() {
  return (
    <div className="slide noise overflow-hidden" style={{ background: '#08080c' }}>
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 70% 40%, #12100f 0%, #08080c 100%)' }} />
      <div className="absolute right-0 bottom-0 font-display font-bold text-white/[0.02] select-none leading-none"
        style={{ fontSize: 'clamp(10rem, 28vw, 34rem)' }}>06</div>

      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">
        <p className="t-eyebrow anim-fade-up mb-6">Chapter 06</p>
        <h2 className="t-hero anim-fade-up d-100 mb-6">
          400+ Events.<br />
          <em className="shimmer not-italic">One Platform.</em>
        </h2>
        <div className="flex items-center gap-5 anim-fade-up d-200 mb-12">
          <span className="gold-rule flex-shrink-0" />
          <p className="t-body max-w-md">
            MOA isn't a venue — it's a platform. Every event connects your brand to 40 million annual
            visitors and a national media footprint that amplifies every activation far beyond the walls.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 anim-fade-up d-300">
          {[
            { icon: Mic2, label: 'Concerts & Performances' },
            { icon: ShoppingBag, label: 'Brand Activations' },
            { icon: Building2, label: 'Corporate Events' },
            { icon: Star, label: 'Celebrity Appearances' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col gap-3">
              <Icon size={18} className="text-gold" />
              <p className="font-sans text-sm text-pearl font-light">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const VENUES = [
  {
    name: 'Huntington® Bank Rotunda',
    capacity: '3,000+',
    type: 'Branded Atrium',
    best: 'Concerts · Launches · Celebrity · Seasonal',
    image: '/hungtington.jpg',
    desc: 'The heart of MOA. A named-sponsor venue visible to every visitor in the mall. Maximum exposure for live events, product reveals, and brand activations.',
  },
  {
    name: 'North/South Atriums',
    capacity: '500–1,500',
    type: 'Multi-purpose',
    best: 'Pop-ups · Activations · Showcases',
    image: '/Atrium.jpg',
    desc: 'Four distinct atrium spaces at major entrance points — perfect for branded pop-ups, seasonal installations, and immersive brand experiences.',
  },
  {
    name: 'Nickelodeon Universe',
    capacity: '5,000+',
    type: 'Entertainment Venue',
    best: 'Full buyouts · After-hours · Team events',
    desc: 'Available for exclusive after-hours buyouts. Transform 7 acres of rides and entertainment into a private brand experience or corporate event nobody forgets.',
  },
  {
    name: 'Meeting & Conference Spaces',
    capacity: '50–300',
    type: 'Corporate',
    best: 'B2B · Trade · Private dinners',
    desc: 'Private meeting suites and conference facilities — ideal for partner days, press days, buyer meetings, or VIP brand events alongside public programming.',
  },
];

export function EventsVenues() {
  return (
    <div className="slide bg-ink flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28">
        <p className="t-eyebrow anim-fade-up mb-4">Venue Portfolio</p>
        <h2 className="t-title anim-fade-up d-100 mb-10">
          Every space.<br /><span className="t-subtitle">Every format.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {VENUES.map(({ name, capacity, type, best, image, desc }, i) => (
            <div
              key={name}
              className={`glass p-6 group hover:border-gold/20 transition-all duration-300 hover:-translate-y-0.5 anim-scale-in overflow-hidden relative ${i < 2 ? 'md:row-span-2 flex flex-col' : ''
                }`}
              style={{
                animationDelay: `${0.1 + i * 0.1}s`,
              }}
            >
              {i < 2 && image && (
                <>
                  <Image
                    src={image}
                    alt={name}
                    fill
                    className="absolute inset-0 object-cover"
                    style={{ zIndex: 0 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(8,8,12,0.75)] to-[rgba(8,8,12,0.7)] z-[0.5]" />
                </>
              )}
              <div className={i < 2 ? 'relative z-[1] h-full flex flex-col' : ''}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <p className="font-display text-lg font-medium text-pearl leading-snug" style={i < 2 ? { textShadow: '0 2px 8px rgba(0,0,0,0.8)' } : {}}>{name}</p>
                  <div className="text-right flex-shrink-0">
                    <p className="font-display text-xl text-gold font-light" style={i < 2 ? { textShadow: '0 2px 8px rgba(0,0,0,0.8)' } : {}}>{capacity}</p>
                    <p className="t-label" style={i < 2 ? { textShadow: '0 1px 4px rgba(0,0,0,0.8)' } : {}}>capacity</p>
                  </div>
                </div>
                <p className="font-mono text-[8px] tracking-widest uppercase text-gold mb-3 opacity-70" style={i < 2 ? { textShadow: '0 1px 4px rgba(0,0,0,0.8)' } : {}}>{type} · {best}</p>
                <p className={`font-sans text-xs font-light leading-relaxed ${i < 2 ? 'flex-1 text-pearl' : 'text-mist'}`} style={i < 2 ? { textShadow: '0 1px 4px rgba(0,0,0,0.8)' } : {}}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PAST = [
  { title: 'Prince Tribute: REIGN', type: 'Concert', venue: 'Huntington Rotunda' },
  { title: 'Nike Flagship Launch', type: 'Brand Activation', venue: 'South Atrium' },
  { title: 'WCW Monday Nitro (1995)', type: 'Historic Milestone', venue: 'Full Takeover' },
  { title: 'Holiday Music Festival', type: 'Annual Series', venue: 'Multiple Stages' },
  { title: 'Spring Music Festival', type: 'Annual Series', venue: 'Multiple Stages' },
  { title: 'Film Premiere Activations', type: 'Entertainment', venue: 'Rotunda + Atriums' },
];

export function EventsBooking() {
  return (
    <div className="slide bg-void flex items-center overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold/[0.04] blur-[100px]" />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-16 items-start lg:items-center">

        <div>
          <p className="t-eyebrow anim-fade-up mb-4">Event Highlights</p>
          <h2 className="t-title anim-fade-up d-100 mb-10">
            A proven<br /><span className="t-subtitle">track record.</span>
          </h2>

          <div className="space-y-0 anim-fade-up d-200">
            {PAST.map(({ title, type, venue }, i) => (
              <div key={title}
                className="flex items-center justify-between py-4 border-b border-ash/30 group hover:border-gold/20 transition-colors duration-200"
                style={{ animationDelay: `${0.1 + i * 0.05}s` }}
              >
                <div className="flex items-center gap-4">
                  <span className="w-1 h-1 rounded-full bg-gold/50 group-hover:bg-gold transition-colors duration-200 flex-shrink-0" />
                  <span className="font-sans text-sm text-pearl font-medium">{title}</span>
                </div>
                <div className="flex items-center gap-6 flex-shrink-0 ml-4">
                  <span className="t-label text-gold hidden md:block">{type}</span>
                  <span className="t-label hidden lg:block">{venue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking CTA */}
        <div className="glass-gold p-8 flex flex-col gap-6 anim-scale-in d-300">
          <div>
            <p className="t-eyebrow mb-3">Book Your Event</p>
            <h3 className="font-display text-2xl font-light text-ivory">From concept<br />to activation.</h3>
          </div>
          <p className="font-sans text-xs text-mist font-light leading-relaxed">
            Our events team builds fully custom proposals — from intimate product launches to
            10,000-person concerts. Response within 24 hours.
          </p>
          <div className="space-y-3">
            <button className="btn-primary w-full justify-center"><span>Request Proposal</span><ArrowRight size={12} /></button>
            <button className="btn-ghost w-full justify-center"><span>Download Venue Specs</span></button>
          </div>
          <p className="t-label opacity-50">Events team · events@mallofamerica.com</p>
        </div>
      </div>
    </div>
  );
}
