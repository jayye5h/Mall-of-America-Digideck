'use client';
import { useDeck } from '@/lib/deckContext';
import { CHAPTERS } from '@/lib/slides';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SlideControls() {
  const { chapterIdx, slideIdx, goNext, goPrev, canNext, canPrev, globalIndex, totalSlides } = useDeck();
  const chapter = CHAPTERS[chapterIdx];
  const slideCount = chapter.slides.length;
  const progress = ((globalIndex + 1) / totalSlides) * 100;

  return (
    <>
      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* Bottom controls */}
      <div className="fixed bottom-8 left-0 right-0 z-[150] flex items-center justify-between px-8 md:px-12">

        {/* Chapter + slide info */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-gold">
            {String(chapterIdx + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}
          </span>
          <span className="block w-px h-3 bg-ash" />
          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-mist">
            {chapter.label}
          </span>
        </div>

        {/* Slide dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: slideCount }).map((_, i) => (
            <button
              key={i}
              className={`slide-dot ${i === slideIdx ? 'active' : ''}`}
              onClick={() => {}}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex items-center gap-2">
          <button className="arrow-btn" onClick={goPrev} disabled={!canPrev} aria-label="Previous">
            <ChevronLeft size={16} />
          </button>
          <button className="arrow-btn" onClick={goNext} disabled={!canNext} aria-label="Next">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Click zones left / right */}
      <div
        className="fixed left-0 top-16 bottom-20 w-16 z-[100] cursor-none"
        onClick={goPrev}
      />
      <div
        className="fixed right-0 top-16 bottom-20 w-16 z-[100] cursor-none"
        onClick={goNext}
      />
    </>
  );
}
