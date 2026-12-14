'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

type Props = {
  trigger: number; // increment to fire a burst
};

const HEARTS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 480,
  y: -(160 + Math.random() * 420),
  rotate: (Math.random() - 0.5) * 90,
  scale: 0.5 + Math.random() * 1.3,
  delay: Math.random() * 0.25,
  gold: i % 4 === 0,
}));

export default function HeartBurst({ trigger }: Props) {
  if (!trigger) return null;
  return (
    <div key={trigger} className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden">
      {HEARTS.map((h) => (
        <motion.span
          key={h.id}
          className="absolute"
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: h.x,
            y: h.y,
            scale: h.scale,
            rotate: h.rotate,
          }}
          transition={{ duration: 1.9, delay: h.delay, ease: 'easeOut' }}
        >
          <Heart
            className={h.gold ? 'h-6 w-6 fill-[#D6B77A] text-[#D6B77A]' : 'h-6 w-6 fill-[#A0243A] text-[#A0243A]'}
          />
        </motion.span>
      ))}
    </div>
  );
}
