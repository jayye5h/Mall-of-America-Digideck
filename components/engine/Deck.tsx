'use client';
import { useDeck } from '@/lib/deckContext';
import { CHAPTERS } from '@/lib/slides';
import SlideTransition from '@/components/engine/SlideTransition';
import SlideRenderer from '@/components/engine/SlideRenderer';
import ChapterNav from '@/components/engine/ChapterNav';
import SlideControls from '@/components/engine/SlideControls';
import CustomCursor from '@/components/engine/CustomCursor';

export default function Deck() {
  const { chapterIdx, slideIdx } = useDeck();
  const chapter = CHAPTERS[chapterIdx];
  const slide = chapter.slides[slideIdx];

  return (
    <div className="deck-viewport">
      <CustomCursor />
      <ChapterNav />

      {/* Main slide area */}
      <SlideTransition slideKey={slide.id}>
        <SlideRenderer component={slide.component} />
      </SlideTransition>

      <SlideControls />
    </div>
  );
}
