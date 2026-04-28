'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useDeck } from '@/lib/deckContext';
import { ReactNode } from 'react';

const variants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 60 : -60,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -60 : 60,
    scale: 0.98,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function SlideTransition({
  slideKey,
  children,
}: {
  slideKey: string;
  children: ReactNode;
}) {
  const { direction } = useDeck();

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={slideKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        className="slide"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
