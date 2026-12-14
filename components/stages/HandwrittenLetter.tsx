'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PenLine, RotateCcw, Heart } from 'lucide-react';
import RomanticButton from '@/components/shared/RomanticButton';
import { letterStage } from '@/data/birthday-content';

type Props = { onComplete: () => void };

const CHAR_MS = 26; // ms per character
const LINE_PAUSE = 260; // pause between lines

export default function HandwrittenLetter({ onComplete }: Props) {
  const reduceMotion = useReducedMotion();
  const lines = letterStage.lines;
  const [revealed, setRevealed] = useState<number[]>([]); // chars revealed per line
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);
  const paperRef = useRef<HTMLDivElement>(null);
  const activeLineRef = useRef<HTMLDivElement>(null);
  const replayRef = useRef<() => void>(() => {});

  const start = useCallback(() => {
    setRevealed([]);
    setLineIndex(0);
    setDone(false);
  }, []);
  replayRef.current = start;

  useEffect(() => {
    if (reduceMotion) {
      setRevealed(lines.map((l) => l.length));
      setLineIndex(lines.length);
      setDone(true);
      return;
    }
    let line = 0;
    let char = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (line >= lines.length) {
        setDone(true);
        return;
      }
      const text = lines[line];
      if (char < text.length) {
        char += 1;
        setRevealed((prev) => {
          const next = [...prev];
          next[line] = char;
          return next;
        });
        timer = setTimeout(tick, CHAR_MS + (text[char - 1] === '.' ? 180 : 0));
      } else {
        setRevealed((prev) => {
          const next = [...prev];
          next[line] = text.length;
          return next;
        });
        line += 1;
        char = 0;
        timer = setTimeout(tick, LINE_PAUSE);
      }
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  // auto-scroll as writing progresses
  useEffect(() => {
    activeLineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [lineIndex]);

  const currentCharPos = () => {
    if (done || lineIndex >= lines.length) return null;
    const line = lineIndex;
    return { line };
  };
  const pos = currentCharPos();

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center px-4 py-14 sm:py-16">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-xs uppercase tracking-[0.4em] text-[#B9954E]"
      >
        {letterStage.paperTitle}
      </motion.p>

      {/* Paper */}
      <motion.div
        ref={paperRef}
        initial={{ opacity: 0, y: 50, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="paper-texture relative z-10 mt-8 w-full max-w-2xl rounded-lg border border-[#D6B77A]/40 px-6 py-10 shadow-romantic sm:px-14 sm:py-14"
      >
        {/* ruled baseline hint */}
        <div className="pointer-events-none absolute inset-x-8 sm:inset-x-14">
          {lines.map((_, i) => (
            <div key={i} className="h-px" style={{ marginTop: i === 0 ? '52px' : '34px', background: 'rgba(214,183,122,0.14)' }} />
          ))}
        </div>

        {/* corner hearts */}
        <Heart className="absolute right-5 top-5 h-4 w-4 fill-[#A0243A]/25 text-[#A0243A]/25" />
        <Heart className="absolute bottom-5 left-5 h-3 w-3 fill-[#D6B77A]/40 text-[#D6B77A]/40" />

        <div className="relative" style={{ minHeight: `${lines.length * 34 + 40}px` }}>
          {lines.map((text, i) => {
            const chars = revealed[i] ?? 0;
            const isActive = pos?.line === i && !done;
            return (
              <div
                key={i}
                ref={isActive ? activeLineRef : undefined}
                className={`relative whitespace-pre-wrap font-script leading-[34px] ${
                  text ? 'text-[#4A2B33]' : ''
                } ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} ${
                  i >= lines.length - 2 ? 'text-right text-[#701F35]' : ''
                }`}
                style={{ minHeight: text ? undefined : '34px' }}
              >
                {text.slice(0, chars)}
                {isActive && (
                  <motion.span
                    layout
                    className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-[#701F35]/70 align-middle"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 0.7, repeat: Infinity }}
                  />
                )}
                {/* animated pen */}
                {isActive && !reduceMotion && (
                  <motion.span
                    className="pointer-events-none absolute -top-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    aria-hidden
                  >
                    <PenLine className="h-5 w-5 -scale-x-100 rotate-[125deg] text-[#701F35]/80" />
                  </motion.span>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Controls */}
      <div className="relative z-10 mt-8 flex flex-col items-center gap-4">
        {done ? (
          <>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-script text-2xl text-[#A0243A]"
            >
              Every word, written just for you.
            </motion.p>
            <RomanticButton onClick={onComplete}>I Finished Reading</RomanticButton>
            <button
              onClick={() => replayRef.current()}
              className="flex items-center gap-2 text-sm text-[#B9954E] transition-colors hover:text-[#701F35]"
            >
              <RotateCcw className="h-4 w-4" />
              {letterStage.replayLabel}
            </button>
          </>
        ) : (
          <p className="animate-pulse text-sm tracking-wide text-[#4A2B33]/50">Writing...</p>
        )}
      </div>
    </div>
  );
}
