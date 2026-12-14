'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Milestone, Heart } from 'lucide-react';
import RomanticButton from '@/components/shared/RomanticButton';
import { timelineStage } from '@/data/birthday-content';

type Props = { onDone: () => void };

export default function LoveTimeline({ onDone }: Props) {
  const entries = timelineStage.entries;

  return (
    <div className="cinematic-bg relative min-h-screen overflow-hidden px-4 py-16 sm:px-8">
      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#B9954E]">
            <Milestone className="h-4 w-4" />
            Our Love Story
          </div>
          <h2 className="mt-5 font-script text-4xl text-[#701F35] sm:text-5xl">
            {timelineStage.title}
          </h2>
          <p className="mt-3 font-serif-display text-base italic text-[#4A2B33]/70 sm:text-lg">
            {timelineStage.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* central line */}
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#D6B77A]/60 to-transparent sm:left-1/2" />

          <div className="flex flex-col gap-14">
            {entries.map((entry, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${
                    left ? 'sm:pr-14' : 'sm:ml-auto sm:pl-14'
                  }`}
                >
                  {/* node */}
                  <div
                    className={`absolute left-5 top-2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#D6B77A] bg-[#FFFDF8] shadow-md sm:left-auto ${
                      left ? 'sm:-right-[18px] sm:translate-x-0' : 'sm:-left-[18px] sm:translate-x-0'
                    }`}
                  >
                    <Heart className="h-4 w-4 fill-[#A0243A] text-[#A0243A]" />
                  </div>

                  <div className="paper-texture w-full rounded-xl border border-[#D6B77A]/40 p-6 shadow-romantic">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#B9954E]">{entry.date}</p>
                    <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#701F35] sm:text-2xl">
                      {entry.title}
                    </h3>
                    {entry.image && (
                      <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border-2 border-white shadow-sm">
                        <Image
                          src={entry.image}
                          alt={entry.title}
                          fill
                          loading="lazy"
                          sizes="(max-width: 640px) 90vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="mt-3 font-serif-display text-base italic leading-relaxed text-[#4A2B33]/85 sm:text-lg">
                      {entry.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <RomanticButton onClick={onDone}>One Last Thing...</RomanticButton>
        </div>
      </div>
    </div>
  );
}
