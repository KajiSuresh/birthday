'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

type Props = {
  stages: number;
  current: number; // 0-based
};

export default function ProgressIndicator({ stages, current }: Props) {
  const pct = Math.min(100, Math.round(((current + 1) / stages) * 100));
  return (
    <div className="fixed left-1/2 top-3 z-40 w-40 -translate-x-1/2 sm:w-56" aria-label="Journey progress">
      <div className="flex items-center gap-1.5">
        <Heart className="h-3 w-3 shrink-0 fill-[#D6B77A] text-[#D6B77A]" />
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#701F35]/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#A0243A] to-[#D6B77A]"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </div>
  );
}
