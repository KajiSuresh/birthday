'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingPetals from '@/components/shared/FloatingPetals';
import MusicPlayer from '@/components/shared/MusicPlayer';
import ProgressIndicator from '@/components/shared/ProgressIndicator';
import WhiteRoseBouquet from '@/components/stages/WhiteRoseBouquet';
import SecretEnvelope from '@/components/stages/SecretEnvelope';
import PasswordScreen from '@/components/stages/PasswordScreen';
import EnvelopeOpening from '@/components/stages/EnvelopeOpening';
import HandwrittenLetter from '@/components/stages/HandwrittenLetter';
import ReadingConfirmation from '@/components/stages/ReadingConfirmation';
import EyeReveal from '@/components/stages/EyeReveal';
import VideoReveal from '@/components/stages/VideoReveal';
import MemoriesGallery from '@/components/stages/MemoriesGallery';
import LoveTimeline from '@/components/stages/LoveTimeline';
import BirthdayCelebration from '@/components/stages/BirthdayCelebration';
import { couple } from '@/data/birthday-content';

const STAGES = 11;

export default function Journey() {
  const [stage, setStage] = useState(0);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 800);
    return () => clearTimeout(t);
  }, []);

  const next = () => setStage((s) => Math.min(s + 1, STAGES - 1));
  const goto = (s: number) => setStage(s);

  const renderStage = () => {
    switch (stage) {
      case 0:
        return <WhiteRoseBouquet onDone={() => goto(1)} />;
      case 1:
        return <SecretEnvelope onSealClick={() => goto(2)} />;
      case 2:
        return <PasswordScreen onUnlocked={() => goto(3)} />;
      case 3:
        return <EnvelopeOpening onOpened={() => goto(4)} />;
      case 4:
        return <HandwrittenLetter onComplete={() => goto(5)} />;
      case 5:
        return <ReadingConfirmation onConfirmed={() => goto(6)} onReread={() => goto(4)} />;
      case 6:
        return <EyeReveal onOpen={() => goto(7)} />;
      case 7:
        return <VideoReveal onDone={() => goto(10)} />;
      case 8:
        return <MemoriesGallery onDone={() => goto(10)} />;
      case 9:
        return <LoveTimeline onDone={() => goto(10)} />;
      case 10:
        return <BirthdayCelebration onDone={() => goto(0)} />;
      default:
        return null;
    }
  };

  // stages with a dark/party look get the dark chrome
  const darkStage = stage === 6 || stage === 10;

  return (
    <main className={`relative min-h-screen ${darkStage ? 'bg-[#3A1520]' : ''}`}>
      {/* Boot splash */}
      <AnimatePresence>
        {!booted && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#FFFDF8]"
          >
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="font-serif-display text-2xl font-medium text-[#701F35] sm:text-3xl"
            >
              {couple.websiteTitle}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="mt-4 px-6 text-center font-script text-xl text-[#B9954E]"
            >
              {couple.tagline}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -26 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          {renderStage()}
        </motion.div>
      </AnimatePresence>

      {/* petals that float over every stage */}
      {stage !== 0 && stage !== 10 && <FloatingPetals count={6} opacity={0.35} />}

      {/* progress hides on splash + finale */}
      {booted && stage > 0 && stage < STAGES - 1 && (
        <ProgressIndicator stages={STAGES - 2} current={stage - 1} />
      )}

      <MusicPlayer />
    </main>
  );
}
