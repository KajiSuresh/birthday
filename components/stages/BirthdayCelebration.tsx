'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cake, Flame, Sparkles } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import HeartBurst from '@/components/shared/HeartBurst';
import { celebrationStage, couple } from '@/data/birthday-content';

const CANDLE_COUNT = 5;

type Props = { onDone: () => void };

export default function BirthdayCelebration({ onDone }: Props) {
  const reduceMotion = useReducedMotion();
  const [lit, setLit] = useState<boolean[]>(Array(CANDLE_COUNT).fill(true));
  const [allOut, setAllOut] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [burst, setBurst] = useState(0);

  const confetti = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3.5 + Math.random() * 4,
        size: 4 + Math.random() * 8,
        gold: i % 3 === 0,
        rose: i % 3 === 1,
        drift: (Math.random() - 0.5) * 120,
      })),
    []
  );

  const blowCandle = (i: number) => {
    if (!lit[i]) return;
    const next = [...lit];
    next[i] = false;
    setLit(next);
    if (next.every((c) => !c) && !allOut) {
      setAllOut(true);
      setBurst((b) => b + 1);
      setTimeout(() => setCelebrating(true), reduceMotion ? 100 : 900);
    }
  };

  const relight = () => {
    setLit(Array(CANDLE_COUNT).fill(true));
    setAllOut(false);
    setCelebrating(false);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gradient-to-b from-[#3A1520] via-[#5C1B2E] to-[#701F35] px-4 py-16">
      {/* celebration confetti + petals */}
      {celebrating && !reduceMotion && (
        <>
          <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
            {confetti.map((c) => (
              <motion.span
                key={c.id}
                className="absolute top-[-20px]"
                style={{
                  left: `${c.left}%`,
                  width: c.size,
                  height: c.size * 0.6,
                  borderRadius: 2,
                  background: c.gold ? '#D6B77A' : c.rose ? '#E8CF96' : '#F8E4E8',
                }}
                animate={{ y: ['-4vh', '110vh'], x: [0, c.drift, 0], rotate: [0, 360] }}
                transition={{ duration: c.duration, delay: c.delay, repeat: Infinity, ease: 'linear' }}
              />
            ))}
          </div>
          <FloatingPetals count={12} opacity={0.7} />
        </>
      )}
      <HeartBurst trigger={burst} />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#E8CF96]">
          <Cake className="h-4 w-4" />
          The Final Surprise
        </div>
        <h2 className="text-gold-gradient mt-6 font-serif-display text-5xl font-semibold leading-tight sm:text-6xl md:text-7xl">
          {celebrationStage.title}
        </h2>
      </motion.div>

      {/* Cake */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, type: 'spring', stiffness: 60 }}
        className="relative z-10 mt-14 w-72 sm:w-96"
      >
        <p className={`mb-8 text-center text-sm tracking-wide ${allOut ? 'text-[#E8CF96]' : 'text-white/70'}`}>
          {allOut ? celebrationStage.wishMessage : celebrationStage.cakeInstruction}
        </p>

        {/* candles */}
        <div className="flex items-end justify-center gap-6">
          {lit.map((isLit, i) => (
            <button
              key={i}
              onClick={() => blowCandle(i)}
              aria-label={isLit ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
              className="group relative flex flex-col items-center outline-none"
            >
              {/* flame */}
              {isLit ? (
                <span className="candle-glow relative mb-1 block h-7 w-3">
                  <span className="animate-flicker absolute inset-0 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[radial-gradient(circle_at_50%_75%,#FFF3C4,#FFC24B_55%,#F97316)]" />
                </span>
              ) : (
                <span className="mb-1 flex h-7 items-center">
                  <motion.span
                    initial={{ opacity: 0.6, y: 0 }}
                    animate={{ opacity: 0, y: -26 }}
                    transition={{ duration: 1.1 }}
                    className="block h-2 w-2 rounded-full bg-white/60"
                  />
                </span>
              )}
              {/* wick */}
              <span className="h-2 w-[2px] bg-[#2A1218]" />
              {/* candle body */}
              <span className="block h-14 w-4 rounded-t-md bg-gradient-to-r from-[#F8E4E8] via-[#FFFDF8] to-[#F8E4E8] shadow-inner transition-transform group-hover:scale-105" />
            </button>
          ))}
        </div>

        {/* tiers */}
        <div className="mx-auto -mt-1 h-5 w-56 rounded-t-lg bg-gradient-to-b from-[#F9EFE2] to-[#EDDCC3] shadow-md" />
        <div className="mx-auto h-8 w-72 rounded-lg bg-gradient-to-b from-[#F3E3CE] to-[#E2C9A4] shadow-lg" />
        <div className="mx-auto -mt-0.5 h-10 w-80 rounded-lg bg-gradient-to-b from-[#EFDDBC] to-[#D6B77A] shadow-xl" />
        <div className="mx-auto h-3 w-[22rem] max-w-full rounded-b-2xl bg-gradient-to-b from-[#C9A86A] to-[#B9954E] shadow-xl" />
      </motion.div>

      {/* Messages */}
      <div className="relative z-10 mt-14 flex max-w-2xl flex-col items-center gap-6 text-center">
        {celebrating ? (
          <>
            {celebrationStage.finalMessage.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 + i * 1.1 }}
                className={`font-serif-display leading-relaxed text-[#F5EBDD]/95 ${
                  i === celebrationStage.finalMessage.length - 1
                    ? 'font-script text-4xl text-[#E8CF96] sm:text-5xl'
                    : 'text-lg italic sm:text-xl'
                }`}
              >
                {line}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: celebrationStage.finalMessage.length * 1.1 + 0.5 }}
              className="mt-8 flex flex-col items-center gap-6"
            >
              <div className="h-px w-40 bg-gradient-to-r from-transparent via-[#D6B77A] to-transparent" />
              <p className="font-script text-5xl text-gold-gradient sm:text-6xl">
                {celebrationStage.closing}
              </p>
              <p className="text-xs uppercase tracking-[0.4em] text-[#E8CF96]/70">
                For {couple.herName}, always
              </p>
              <div className="mt-4 flex gap-4">
                <button
                  onClick={relight}
                  className="flex items-center gap-2 rounded-full border border-[#D6B77A]/50 px-5 py-2 text-sm text-[#E8CF96] transition-colors hover:bg-[#D6B77A]/10"
                >
                  <Flame className="h-4 w-4" />
                  Light the candles again
                </button>
                <button
                  onClick={onDone}
                  className="flex items-center gap-2 rounded-full border border-[#D6B77A]/50 px-5 py-2 text-sm text-[#E8CF96] transition-colors hover:bg-[#D6B77A]/10"
                >
                  <Sparkles className="h-4 w-4" />
                  Begin the journey again
                </button>
              </div>
            </motion.div>
          </>
        ) : (
          <p className="animate-pulse font-serif-display text-base italic text-white/60">
            {lit.every((c) => !c) ? 'Your wish is travelling to the stars...' : 'Make a wish, then blow out every candle...'}
          </p>
        )}
      </div>
    </div>
  );
}
