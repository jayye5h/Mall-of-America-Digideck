'use client';
import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { CHAPTERS, getTotalSlides, getGlobalIndex } from '@/lib/slides';

interface DeckState {
  chapterIdx: number;
  slideIdx: number;
  direction: 1 | -1;
  totalSlides: number;
  globalIndex: number;
  goNext: () => void;
  goPrev: () => void;
  goToChapter: (ci: number) => void;
  goToSlide: (ci: number, si: number) => void;
  canNext: boolean;
  canPrev: boolean;
}

const DeckContext = createContext<DeckState | null>(null);

export function DeckProvider({ children }: { children: ReactNode }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = CHAPTERS[chapterIdx].slides.length;
  const isLastSlide = slideIdx === total - 1;
  const isFirstSlide = slideIdx === 0;
  const isLastChapter = chapterIdx === CHAPTERS.length - 1;
  const isFirstChapter = chapterIdx === 0;

  const canNext = !(isLastSlide && isLastChapter);
  const canPrev = !(isFirstSlide && isFirstChapter);

  const goNext = useCallback(() => {
    if (!canNext) return;
    setDirection(1);
    if (!isLastSlide) {
      setSlideIdx((s) => s + 1);
    } else {
      setChapterIdx((c) => c + 1);
      setSlideIdx(0);
    }
  }, [canNext, isLastSlide]);

  const goPrev = useCallback(() => {
    if (!canPrev) return;
    setDirection(-1);
    if (!isFirstSlide) {
      setSlideIdx((s) => s - 1);
    } else {
      const prevCh = chapterIdx - 1;
      setChapterIdx(prevCh);
      setSlideIdx(CHAPTERS[prevCh].slides.length - 1);
    }
  }, [canPrev, isFirstSlide, chapterIdx]);

  const goToChapter = useCallback((ci: number) => {
    setDirection(ci > chapterIdx ? 1 : -1);
    setChapterIdx(ci);
    setSlideIdx(0);
  }, [chapterIdx]);

  const goToSlide = useCallback((ci: number, si: number) => {
    setDirection(ci > chapterIdx ? 1 : -1);
    setChapterIdx(ci);
    setSlideIdx(si);
  }, [chapterIdx]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault(); goNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault(); goPrev();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  return (
    <DeckContext.Provider value={{
      chapterIdx, slideIdx, direction,
      totalSlides: getTotalSlides(),
      globalIndex: getGlobalIndex(chapterIdx, slideIdx),
      goNext, goPrev, goToChapter, goToSlide,
      canNext, canPrev,
    }}>
      {children}
    </DeckContext.Provider>
  );
}

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error('useDeck must be inside DeckProvider');
  return ctx;
}
