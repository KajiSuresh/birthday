'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import RomanticButton from '@/components/shared/RomanticButton';
import { envelopeStage } from '@/data/birthday-content';

type Props = { onSealClick: () => void };

export default function SecretEnvelope({ onSealClick }: Props) {
  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <FloatingPetals count={8} opacity={0.55} />

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#B9954E]"
      >
        <Mail className="h-4 w-4" />
        Special Delivery
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.7 }}
        className="mt-5 text-center font-script text-4xl text-[#701F35] sm:text-5xl"
      >
        {envelopeStage.message}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="mt-3 font-serif-display text-lg italic text-[#4A2B33]/80"
      >
        {envelopeStage.subMessage}
      </motion.p>

      {/* 3D Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 25 }}
        animate={{ opacity: 1, y: 0, rotateX: 8 }}
        transition={{ duration: 1.4, delay: 1.6, ease: 'easeOut' }}
        style={{ perspective: 900 }}
        className="relative z-10 mt-12"
      >
        <motion.button
          whileHover={{ scale: 1.03, rotateX: 0 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSealClick}
          aria-label="Open the envelope"
          className="group relative block cursor-pointer outline-none"
        >
          {/* envelope body */}
          <div
            className="paper-texture relative h-52 w-80 rounded-xl border border-[#D6B77A]/50 shadow-romantic sm:h-60 sm:w-96"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* inner V flaps */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <div className="absolute left-0 top-0 h-full w-full">
                <div className="absolute left-0 top-0 h-0 w-0 border-l-[100%] border-t-[65%] border-l-transparent border-t-[#EFE2CC]" style={{ borderLeftWidth: '50%' }} />
                <div className="absolute right-0 top-0 h-0 w-0 border-r-[100%] border-t-[65%] border-r-transparent border-t-[#F0E0C8]" style={{ borderRightWidth: '50%' }} />
                <div className="absolute bottom-0 left-0 h-0 w-full border-x-[50%] border-b-[70%] border-x-transparent border-b-[#F3E7D3]" />
              </div>
              {/* letter peeking */}
              <div className="absolute left-1/2 top-6 h-36 w-[88%] -translate-x-1/2 rounded-sm bg-[#FFFDF8] shadow-inner">
                <div className="mx-auto mt-5 h-px w-1/2 bg-[#D6B77A]/50" />
                <div className="mx-auto mt-3 h-px w-2/3 bg-[#D6B77A]/30" />
                <div className="mx-auto mt-3 h-px w-1/2 bg-[#D6B77A]/30" />
              </div>
            </div>
            {/* top flap (open position - rotated back) */}
            <div
              className="absolute left-0 top-0 h-0 w-full origin-top border-l-[50vw] border-r-[50vw] border-t-[110px] border-l-transparent border-r-transparent border-t-[#E9D9BC]"
              style={{ borderWidth: '0 50% 0 50%', borderTopWidth: '110px', borderTopColor: '#E9D9BC', transform: 'rotateX(180deg)', transformOrigin: 'top', position: 'absolute', height: 0, pointerEvents: 'none', opacity: 0 }}
            />
            {/* wax seal */}
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ scale: [1, 1.06, 1], filter: ['drop-shadow(0 4px 8px rgba(112,31,53,0.4))', 'drop-shadow(0 4px 14px rgba(160,36,58,0.65))', 'drop-shadow(0 4px 8px rgba(112,31,53,0.4))'] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#C4435A,#A0243A_55%,#701F35)] shadow-lg"
              >
                <span className="font-script text-2xl leading-none text-[#F8E4E8]">♥</span>
              </motion.div>
            </div>
          </div>
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="relative z-10 mt-10"
      >
        <RomanticButton onClick={onSealClick}>{envelopeStage.instruction}</RomanticButton>
      </motion.div>
    </div>
  );
}
