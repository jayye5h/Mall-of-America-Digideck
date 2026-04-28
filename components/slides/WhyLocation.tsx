'use client';
import { Plane, Car, Globe, Building } from 'lucide-react';

const POINTS = [
  { icon: Plane, title: 'MSP Airport', body: 'Under 10 minutes. Direct connection to 150+ US cities and major international hubs.' },
  { icon: Car, title: 'Highway Access', body: 'I-494 direct access. 13,000 on-site parking spaces. Zero friction arrival.' },
  { icon: Globe, title: 'Regional Draw', body: '40% of visitors travel 150+ miles specifically for MOA. A true destination, not a convenience stop.' },
  { icon: Building, title: 'Two On-Site Hotels', body: 'JW Marriott and Radisson Blu connected directly — extending guest stays and event capacity.' },
];

export default function WhyLocation() {
  return (
    <div className="slide bg-obsidian flex items-center overflow-hidden">
      {/* Subtle radial */}
      <div className="absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 70% 50%, #1a1a1a 0%, #080808 100%)' }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-20 lg:px-28 grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-20 items-start lg:items-center">

        {/* Left */}
        <div>
          <p className="t-eyebrow anim-fade-up mb-4">Location</p>
          <h2 className="t-title anim-fade-up d-100 mb-6">
            The center<br />
            <span className="t-subtitle">of everything.</span>
          </h2>
          <p className="t-body anim-fade-up d-200 max-w-sm mb-10">
            Bloomington, Minnesota. Its own zip code. A destination so compelling that it has its
            own gravitational pull — drawing visitors from every state and 80+ countries.
          </p>

          {/* Map placeholder with crosshair */}
          <div className="relative h-40 glass border border-ash/40 flex items-center justify-center anim-fade-up d-300">
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, #b8965a 0, #b8965a 1px, transparent 0, transparent 28px), repeating-linear-gradient(90deg, #b8965a 0, #b8965a 1px, transparent 0, transparent 28px)',
              }} />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gold animate-ping opacity-70 absolute" />
              <div className="w-3 h-3 rounded-full bg-gold relative z-10" />
              <p className="font-mono text-[9px] tracking-widest uppercase text-gold mt-4">Bloomington, MN · 55425</p>
            </div>
          </div>
        </div>

        {/* Right: location features */}
        <div className="grid grid-cols-1 gap-4">
          {POINTS.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="flex items-start gap-5 glass p-5 anim-slide-r"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center border border-gold/20 bg-gold/5">
                <Icon size={14} className="text-gold" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-pearl mb-1">{title}</p>
                <p className="font-sans text-xs text-mist font-light leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
