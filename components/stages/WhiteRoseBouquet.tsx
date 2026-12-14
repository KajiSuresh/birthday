'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import RomanticButton from '@/components/shared/RomanticButton';
import { bouquetStage, couple } from '@/data/birthday-content';

type Props = { onDone: () => void };

export default function WhiteRoseBouquet({ onDone }: Props) {
  const [admired, setAdmired] = useState(false);
  const [burst, setBurst] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-14">
      <FloatingPetals count={16} />

      {/* soft vignette light */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_38%,rgba(255,255,255,0.75),transparent_75%)]" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="relative z-10 text-xs uppercase tracking-[0.4em] text-[#B9954E] sm:text-sm"
      >
        For {couple.herName}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1.1 }}
        className="relative z-10 mt-4 text-center font-script text-4xl text-[#701F35] sm:text-5xl md:text-6xl"
      >
        {bouquetStage.mainMessage}
      </motion.h1>

      {/* Bouquet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: admired ? 1.06 : 1, y: 0 }}
        transition={{
          opacity: { delay: 1.7, duration: 1.4 },
          scale: { delay: admired ? 0 : 1.7, duration: 2.2, ease: 'easeOut' },
          y: { delay: 1.7, duration: 1.4 },
        }}
        className="relative z-10 mt-8 w-72 sm:w-80 md:w-96"
      >
        <div className="animate-glow-pulse absolute -inset-6 rounded-full bg-[radial-gradient(ellipse,rgba(214,183,122,0.35),transparent_70%)]" />
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10rem] rounded-b-3xl border-4 border-white/70 shadow-romantic">
          <Image
            src={bouquetStage.bouquetImage}
            alt="A bouquet of white roses"
            fill
            priority
            sizes="(max-width: 640px) 288px, 384px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#701F35]/15 via-transparent to-transparent" />
        </div>
        {/* satin ribbon */}
        <div className="mx-auto -mt-3 h-4 w-2/3 rounded-full bg-gradient-to-r from-[#E8CF96] via-[#D6B77A] to-[#E8CF96] shadow-md" />
      </motion.div>

      {/* Messages + actions */}
      <div className="relative z-10 mt-8 flex w-full max-w-xl flex-col items-center gap-5 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="max-w-md font-serif-display text-lg italic leading-relaxed text-[#4A2B33]/85 sm:text-xl"
        >
          {bouquetStage.subMessage}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 1 }}
          className="text-xs uppercase tracking-[0.25em] text-[#B9954E]"
        >
          {bouquetStage.footnote}
        </motion.p>

        <AnimatePresence mode="wait">
          {!admired ? (
            <motion.div
              key="admire"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 3.9, duration: 0.7 }}
              className="mt-2"
            >
              <RomanticButton
                onClick={() => {
                  setBurst((b) => b + 1);
                  setTimeout(() => setAdmired(true), reduceMotion ? 0 : 700);
                }}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  {bouquetStage.admireButton}
                </span>
              </RomanticButton>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="font-script text-3xl text-[#A0243A] sm:text-4xl">
                {bouquetStage.admireReveal}
              </p>
              <RomanticButton variant="gold" onClick={onDone}>
                <span className="flex items-center gap-2">
                  {bouquetStage.continueButton}
                  <ArrowRight className="h-5 w-5" />
                </span>
              </RomanticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* admire petal burst */}
      {burst > 0 && (
        <div key={burst} className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {Array.from({ length: 36 }, (_, i) => {
            const angle = (i / 36) * Math.PI * 2;
            const dist = 180 + Math.random() * 340;
            return (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full"
                style={{
                  background: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#F8E4E8' : '#F5EBDD',
                  boxShadow: '0 1px 4px rgba(112,31,53,0.2)',
                }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist + 140,
                  opacity: [0, 1, 1, 0],
                  scale: [0.4, 1.3, 1.1],
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 1.8, delay: (i % 6) * 0.06, ease: 'easeOut' }}
              />
            );
          })}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.4 }}
        className="relative z-10 mt-10 flex items-center gap-2 text-[#A0243A]/70"
      >
        <Heart className="h-4 w-4 fill-current" />
      </motion.div>
    </div>
  );
}
