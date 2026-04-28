import { DeckProvider } from '@/lib/deckContext';
import Deck from '@/components/engine/Deck';

export default function Home() {
  return (
    <DeckProvider>
      <Deck />
    </DeckProvider>
  );
}
