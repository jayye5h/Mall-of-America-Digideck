'use client';
import { useDeck } from '@/lib/deckContext';
import { CHAPTERS } from '@/lib/slides';
import { useState } from 'react';

export default function ChapterNav() {
  const { chapterIdx, goToChapter } = useDeck();
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Hamburger / Menu toggle */}
      <button
        onClick={() => setShow(!show)}
        className="fixed top-6 right-8 z-[200] flex flex-col gap-[5px] group"
        aria-label="Toggle menu"
      >
        <span className={`block h-px bg-gold transition-all duration-300 ${show ? 'w-5 translate-y-[6px] rotate-45' : 'w-5'}`} />
        <span className={`block h-px bg-pearl transition-all duration-300 ${show ? 'opacity-0 w-0' : 'w-4'}`} />
        <span className={`block h-px bg-gold transition-all duration-300 ${show ? 'w-5 -translate-y-[6px] -rotate-45' : 'w-3'}`} />
      </button>

      {/* MOA wordmark top-left */}
      <div className="fixed top-6 left-8 z-[200]">
        <div className="font-display text-[13px] tracking-[0.22em] text-ivory font-medium uppercase">
          Mall of America
        </div>
        <div className="font-mono text-[8px] tracking-[0.3em] text-gold uppercase mt-0.5 opacity-70">
          Investor Deck · Confidential
        </div>
      </div>

      {/* Full chapter menu overlay */}
      <div className={`fixed inset-0 z-[190] transition-all duration-500 ${show ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-obsidian/96 backdrop-blur-xl" onClick={() => setShow(false)} />
        <div className="relative z-10 h-full flex flex-col justify-center items-center gap-4">
          {/* Label */}
          <p className="t-eyebrow mb-8 opacity-50">Navigate to Section</p>
          {CHAPTERS.map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => { goToChapter(i); setShow(false); }}
              className="group flex items-center gap-6 py-3 px-8"
            >
              <span className={`font-mono text-[9px] tracking-widest transition-colors duration-200 ${i === chapterIdx ? 'text-gold' : 'text-ash'}`}>
                0{i + 1}
              </span>
              <span className={`font-display text-3xl md:text-4xl font-light transition-all duration-300 ${
                i === chapterIdx
                  ? 'text-gold-lt'
                  : 'text-mist group-hover:text-pearl'
              }`}>
                {ch.label}
              </span>
              {i === chapterIdx && (
                <span className="block w-8 h-px bg-gold ml-2" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter pills — compact top bar */}
      <div className="fixed top-0 left-0 right-0 z-[150] flex justify-center pt-4 pointer-events-none">
        <div className="flex items-center gap-1 pointer-events-auto">
          {CHAPTERS.map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => goToChapter(i)}
              className={`chapter-pill ${i === chapterIdx ? 'active' : ''}`}
            >
              {ch.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
