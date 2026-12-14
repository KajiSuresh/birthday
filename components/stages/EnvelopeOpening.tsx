'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Props = { onOpened: () => void };

export default function EnvelopeOpening({ onOpened }: Props) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0); // 0 seal breaks, 1 flap opens, 2 letter slides, 3 zoom

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), reduceMotion ? 100 : 900);
    const t2 = setTimeout(() => setPhase(2), reduceMotion ? 300 : 2100);
    const t3 = setTimeout(() => setPhase(3), reduceMotion ? 600 : 3300);
    const t4 = setTimeout(onOpened, reduceMotion ? 900 : 4300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flapRotate = phase >= 1 ? 180 : 0;

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: phase >= 3 ? 0 : 1, scale: phase >= 3 ? 1.6 : 1 }}
        transition={{ duration: reduceMotion ? 0.2 : 1, ease: 'easeInOut' }}
        style={{ perspective: 1100 }}
        className="relative"
      >
        <div className="relative h-56 w-80 sm:h-64 sm:w-96" style={{ transformStyle: 'preserve-3d' }}>
          {/* letter sliding out */}
          <motion.div
            className="paper-texture absolute left-1/2 top-4 z-10 h-44 w-[86%] -translate-x-1/2 rounded-md border border-[#D6B77A]/40 shadow-lg sm:h-52"
            animate={{ y: phase >= 2 ? '-120%' : '0%' }}
            transition={{ duration: reduceMotion ? 0.2 : 1.1, ease: 'easeInOut' }}
          >
            <div className="mx-auto mt-6 h-px w-1/2 bg-[#D6B77A]/50" />
            <div className="mx-auto mt-4 h-px w-2/3 bg-[#D6B77A]/35" />
            <div className="mx-auto mt-4 h-px w-1/2 bg-[#D6B77A]/35" />
            <div className="mx-auto mt-4 h-px w-2/5 bg-[#D6B77A]/35" />
          </motion.div>

          {/* envelope pocket */}
          <div className="paper-texture absolute inset-0 overflow-hidden rounded-xl border border-[#D6B77A]/50 shadow-romantic">
            <div className="absolute left-0 top-0 h-0 w-full border-l-[50%] border-r-[50%] border-t-[65%] border-l-transparent border-r-transparent border-t-[#EFE2CC]" style={{ borderLeftWidth: '50%', borderRightWidth: '50%' }} />
            <div className="absolute bottom-0 left-0 w-full border-l-[50%] border-r-[50%] border-b-[72%] border-l-transparent border-r-transparent border-b-[#F3E7D3]" style={{ borderLeftWidth: '50%', borderRightWidth: '50%' }} />
          </div>

          {/* top flap opening */}
          <motion.div
            className="absolute left-0 top-0 z-20 h-[52%] w-full origin-top rounded-t-xl"
            style={{
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'visible',
            }}
            animate={{ rotateX: flapRotate }}
            transition={{ duration: reduceMotion ? 0.15 : 1.1, ease: 'easeInOut' }}
          >
            <div className="h-full w-full rounded-t-xl bg-gradient-to-b from-[#E9D9BC] to-[#E2CFA9] shadow-md" />
          </motion.div>

          {/* wax seal breaking */}
          <motion.div
            className="absolute left-1/2 top-[46%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#C4435A,#A0243A_55%,#701F35)] shadow-lg"
            animate={
              phase >= 1
                ? { scale: [1, 1.25, 0], opacity: [1, 1, 0], rotate: [0, 12, -8] }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: reduceMotion ? 0.1 : 0.6, ease: 'easeIn' }}
          >
            <span className="font-script text-2xl text-[#F8E4E8]">♥</span>
          </motion.div>

          {/* seal crumbs */}
          {phase >= 1 &&
            Array.from({ length: 8 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 z-30 h-2 w-2 rounded-full bg-[#A0243A]"
                initial={{ opacity: 1, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  x: Math.cos((i / 8) * Math.PI * 2) * 90,
                  y: Math.sin((i / 8) * Math.PI * 2) * 60 + 40,
                }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 2 ? 1 : 0.6 }}
        className="mt-14 font-script text-2xl text-[#701F35]"
      >
        {phase >= 2 ? 'For you, always...' : 'Opening...'}
      </motion.p>
    </div>
  );
}
