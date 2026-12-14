'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, Sparkles } from 'lucide-react';
import RomanticButton from '@/components/shared/RomanticButton';
import { eyeStage } from '@/data/birthday-content';

type Props = { onOpen: () => void };

export default function EyeReveal({ onOpen }: Props) {
  const [opening, setOpening] = useState(false);
  const reduceMotion = useReducedMotion();

  const handle = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, reduceMotion ? 150 : 1400);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2A1218] via-[#4A2230] to-[#701F35] px-4 py-16">
      {/* stars */}
      {Array.from({ length: 40 }, (_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-[#E8CF96]"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.3, 0.7] }}
          transition={{ duration: 2.4 + (i % 5) * 0.7, repeat: Infinity, delay: (i % 10) * 0.4 }}
        />
      ))}

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative z-10 max-w-md text-center font-serif-display text-xl italic leading-relaxed text-[#F5EBDD]/90 sm:text-2xl"
      >
        {eyeStage.message}
      </motion.p>

      {/* The eye */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: opening ? 2.6 : 1 }}
        transition={{ duration: opening ? (reduceMotion ? 0.2 : 1.3) : 1.2, delay: opening ? 0 : 0.8, ease: 'easeInOut' }}
        className="relative z-10 my-12"
        style={{ perspective: 800 }}
      >
        {/* outer glow */}
        <div className="animate-glow-pulse absolute -inset-10 rounded-full bg-[radial-gradient(ellipse,rgba(214,183,122,0.4),transparent_70%)]" />

        {/* eyelid aperture — clips the iris */}
        <motion.div
          className="relative flex h-36 w-64 items-center justify-center overflow-hidden sm:h-44 sm:w-80"
          style={{
            borderRadius: opening ? '50% / 50%' : '0% / 100%',
            transition: 'border-radius 0.001s',
          }}
          animate={{ borderRadius: opening ? ['0% / 100%', '50% / 12%', '50% / 50%'] : '0% / 100%' }}
          transition={{ duration: reduceMotion ? 0.2 : 1.2, times: [0, 0.6, 1], ease: 'easeInOut' }}
        >
          {/* iris */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[radial-gradient(circle_at_38%_32%,#E8CF96,#D6B77A_45%,#8A6A34_85%)] shadow-[0_0_40px_rgba(214,183,122,0.6)] sm:h-28 sm:w-28">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2A1218]">
              <motion.div
                className="h-2.5 w-2.5 rounded-full bg-[#FFFDF8]"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>

        {/* closed lids when not open */}
        {!opening && (
          <motion.div
            className="absolute inset-x-0 top-1/2 z-10 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#E8CF96] to-transparent"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: opening ? 0 : 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.2 }}
        className="relative z-10"
      >
        <RomanticButton variant="gold" onClick={handle}>
          <span className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            {eyeStage.buttonLabel}
          </span>
        </RomanticButton>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-10 mt-8 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#E8CF96]/60"
      >
        <Sparkles className="h-3.5 w-3.5" />
        Only for your eyes
      </motion.p>
    </div>
  );
}
