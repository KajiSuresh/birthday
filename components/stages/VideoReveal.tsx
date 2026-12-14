'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause, Maximize, Volume2, VolumeX, Film } from 'lucide-react';
import RomanticButton from '@/components/shared/RomanticButton';
import { videoStage } from '@/data/birthday-content';

type Props = { onDone: () => void };

export default function VideoReveal({ onDone }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => setFailed(true));
      setPlaying(true);
      setStarted(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const fullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
  };

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
        className="flex w-full max-w-3xl flex-col items-center"
      >
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[#B9954E]">
          <Film className="h-4 w-4" />
          A Secret Screening
        </div>
        <h2 className="mt-5 text-center font-script text-4xl text-[#701F35] sm:text-5xl">
          Made With You In Mind
        </h2>
        <p className="mt-3 font-serif-display text-lg italic text-[#4A2B33]/80">{videoStage.caption}</p>

        {/* Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative mt-10 aspect-video w-full overflow-hidden rounded-2xl border-4 border-white/80 shadow-romantic"
        >
          {failed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F5EBDD] text-center">
              <Film className="h-10 w-10 text-[#D6B77A]" />
              <p className="max-w-xs px-4 text-sm text-[#4A2B33]/70">
                Your video will appear here. Add your file at <span className="font-semibold">public/videos/our-video.mp4</span> (or set the video link in the content file).
              </p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                src={videoStage.videoSrc}
                poster={videoStage.poster}
                preload="metadata"
                playsInline
                onEnded={() => setPlaying(false)}
                onError={() => setFailed(true)}
                onClick={togglePlay}
                className="h-full w-full cursor-pointer bg-[#2A1218] object-contain"
              />
              {!started && (
                <button
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="group absolute inset-0 flex items-center justify-center bg-[#2A1218]/35"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-romantic transition-transform group-hover:scale-110">
                    <Play className="ml-1 h-9 w-9 fill-[#A0243A] text-[#A0243A]" />
                  </span>
                </button>
              )}
              {/* control bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-8 opacity-0 transition-opacity duration-300 hover:opacity-100 focus-within:opacity-100 [opacity:100] sm:[opacity:0]">
                <button onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'} className="text-white/90 hover:text-white">
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <button onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} className="text-white/90 hover:text-white">
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <div className="flex-1" />
                <button onClick={fullscreen} aria-label="Fullscreen" className="text-white/90 hover:text-white">
                  <Maximize className="h-5 w-5" />
                </button>
              </div>
            </>
          )}
        </motion.div>

        <div className="mt-10">
          <RomanticButton variant="ghost" onClick={onDone}>
            Keep Exploring Our Story
          </RomanticButton>
        </div>
      </motion.div>
    </div>
  );
}
