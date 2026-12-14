'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Images } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import RomanticButton from '@/components/shared/RomanticButton';
import { galleryStage } from '@/data/birthday-content';

type Props = { onDone: () => void };

const tilts = ['-3deg', '2deg', '-1.5deg', '3deg', '-2deg', '1.5deg'];

export default function MemoriesGallery({ onDone }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = galleryStage.photos;

  return (
    <div className="cinematic-bg relative min-h-screen overflow-hidden px-4 py-16 sm:px-8">
      <FloatingPetals count={8} opacity={0.4} />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#B9954E]">
            <Images className="h-4 w-4" />
            Our Little Universe
          </div>
          <h2 className="mt-5 max-w-2xl font-script text-4xl leading-snug text-[#701F35] sm:text-5xl">
            {galleryStage.title}
          </h2>
          <p className="mt-3 font-serif-display text-base italic text-[#4A2B33]/70 sm:text-lg">
            {galleryStage.subtitle}
          </p>
        </motion.div>

        {/* Polaroid grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.15 }}
              whileHover={{ rotate: 0, scale: 1.04, zIndex: 5 }}
              onClick={() => setOpenIndex(i)}
              style={{ rotate: tilts[i % tilts.length] }}
              className="group relative block cursor-pointer rounded-sm bg-white p-3 pb-5 shadow-romantic outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
              aria-label={`Open memory: ${photo.caption || 'photo ' + (i + 1)}`}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#F5EBDD]">
                <Image
                  src={photo.src}
                  alt={photo.caption || `Memory ${i + 1}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {photo.caption && (
                <p className="mt-3 line-clamp-1 font-script text-xl leading-snug text-[#4A2B33]">
                  {photo.caption}
                </p>
              )}
            </motion.button>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <RomanticButton onClick={onDone}>Continue Our Story</RomanticButton>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1218]/90 p-4 backdrop-blur-sm"
            onClick={() => setOpenIndex(null)}
          >
            <motion.figure
              initial={{ scale: 0.85, rotate: -2, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className="relative max-h-[85vh] w-full max-w-2xl rounded-sm bg-white p-4 pb-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square max-h-[62vh] w-full overflow-hidden bg-[#F5EBDD]">
                <Image
                  src={photos[openIndex].src}
                  alt={photos[openIndex].caption || `Memory ${openIndex + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              {photos[openIndex].caption && (
                <figcaption className="mt-4 text-center font-script text-2xl text-[#4A2B33]">
                  {photos[openIndex].caption}
                </figcaption>
              )}
              <button
                onClick={() => setOpenIndex(null)}
                aria-label="Close photo"
                className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#701F35] text-white shadow-lg transition-transform hover:scale-110"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
