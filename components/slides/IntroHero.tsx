'use client';
import { useDeck } from '@/lib/deckContext';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef } from 'react';

export default function IntroHero() {
  const { goNext } = useDeck();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoActive, setIsVideoActive] = useState(false);

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

  const handlePlayVideo = () => {
    setIsVideoActive(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <div className="slide noise bg-obsidian overflow-hidden">
      {/* Video BG */}
      <div className="video-bg absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/intro.mp4"
          autoPlay={isVideoActive}
          muted={isMuted}
          loop
          playsInline
          poster="/intro-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ transform: 'scale(1.15)', transformOrigin: 'center' }}
        />
      </div>

      {/* Enter Button Overlay (shows until user clicks) */}
      {!isVideoActive && (
        <button
          onClick={handlePlayVideo}
          data-hover
          className="absolute inset-0 z-[50] flex items-center justify-center group"
          title="Enter presentation"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-transparent opacity-60" />
            <div className="text-center">
              <p className="font-mono text-[9px] tracking-widest uppercase text-mist mb-4 opacity-70">Press to</p>
              <p className="font-display text-4xl text-gold font-light group-hover:text-pearl transition-colors duration-300">
                ENTER
              </p>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-transparent opacity-60" />
          </div>
        </button>
      )}

      {/* Mute Button (only shows when video is active) */}
      {isVideoActive && (
        <button
          onClick={handleMuteToggle}
          data-hover
          className="fixed bottom-28 right-14 z-[150] p-2 rounded-full bg-gold/30 border border-gold/60 hover:bg-gold/50 hover:border-gold/80 hover:shadow-lg hover:shadow-gold/40 transition-all"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX size={20} className="text-pearl" />
          ) : (
            <Volume2 size={20} className="text-pearl" />
          )}
        </button>
      )}

      {/* Layered overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-obsidian/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-obsidian via-transparent to-obsidian/30" />

      {/* Diagonal gold accent line */}
      <div className="absolute top-0 right-[30%] w-px h-full z-[2] opacity-20"
        style={{ background: 'linear-gradient(to bottom, transparent, #b8965a, transparent)' }} />

      {/* Content */}
      <div className="absolute inset-0 z-[3] flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-28 max-w-5xl pt-20 md:pt-0">

        <p className="t-eyebrow anim-fade-up mb-6">
          North America · Est. 1992 · Bloomington, MN
        </p>

        <h1 className="t-hero anim-fade-up d-200 mb-4">
          The World's<br />
          <em className="shimmer not-italic">Greatest</em><br />
          Destination.
        </h1>

        <div className="flex items-center gap-4 mt-2 mb-8 anim-fade-up d-400">
          <span className="gold-rule anim-line d-400" />
          <p className="font-sans text-pearl text-sm font-light tracking-wide max-w-sm">
            5.6M sq ft · 40M annual visitors · One address that changes everything for your brand.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 anim-fade-up d-600">
          <button className="btn-primary" onClick={goNext}>
            <span>Begin Presentation</span>
            <ArrowRight size={13} />
          </button>
          <button className="btn-ghost">
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Bottom-right watermark */}
      <div className="absolute bottom-20 right-10 z-[3] text-right anim-fade-in d-900">
        <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-mist opacity-50">
          Confidential · For Authorized Recipients Only
        </p>
      </div>
    </div>
  );
}
