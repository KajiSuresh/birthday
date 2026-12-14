'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookHeart, ArrowRight, RotateCcw } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import RomanticButton from '@/components/shared/RomanticButton';
import HeartBurst from '@/components/shared/HeartBurst';
import { confirmationStage } from '@/data/birthday-content';

type Props = { onConfirmed: () => void; onReread: () => void };

export default function ReadingConfirmation({ onConfirmed, onReread }: Props) {
  const [thanked, setThanked] = useState(false);
  const [burst, setBurst] = useState(0);

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <FloatingPetals count={10} opacity={0.6} />
      <HeartBurst trigger={burst} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D6B77A]/50 bg-white/80 shadow-romantic"
      >
        <BookHeart className="h-7 w-7 text-[#A0243A]" />
      </motion.div>

      <AnimatePresence mode="wait">
        {!thanked ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center gap-8 text-center"
          >
            <h2 className="mt-8 max-w-lg font-script text-4xl leading-snug text-[#701F35] sm:text-5xl">
              {confirmationStage.question}
            </h2>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <RomanticButton
                onClick={() => {
                  setBurst((b) => b + 1);
                  setTimeout(() => setThanked(true), 900);
                }}
              >
                {confirmationStage.yesButton}
              </RomanticButton>
              <RomanticButton variant="ghost" onClick={onReread}>
                <span className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  {confirmationStage.rereadButton}
                </span>
              </RomanticButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex flex-col items-center gap-8 text-center"
          >
            <h2 className="mt-8 max-w-xl font-serif-display text-2xl italic leading-relaxed text-[#701F35] sm:text-3xl">
              {confirmationStage.thanksMessage}
            </h2>
            <RomanticButton variant="gold" onClick={onConfirmed}>
              <span className="flex items-center gap-2">
                Discover It
                <ArrowRight className="h-5 w-5" />
              </span>
            </RomanticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
