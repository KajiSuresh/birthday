'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, VolumeX, Volume2, X } from 'lucide-react';
import { musicConfig } from '@/data/birthday-content';

export default function MusicPlayer() {
  const tracks = musicConfig.tracks.filter(Boolean);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [available, setAvailable] = useState(tracks.length > 0);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [trackIndex, setTrackIndex] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = tracks.length === 1;
    audio.volume = volume;
    audioRef.current = audio;

    const onEnded = () => {
      if (tracks.length > 1) {
        setTrackIndex((i) => (i + 1) % tracks.length);
      } else {
        setPlaying(false);
      }
    };
    const onError = () => setFailed(true);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    return () => {
      audio.pause();
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || failed) return;
    audio.src = tracks[trackIndex];
    audio.load();
    if (playing) {
      audio.play().catch(() => setPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex, failed]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || failed) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }, [playing, failed]);

  if (!available || failed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="flex items-center gap-3 rounded-full border border-[#D6B77A]/40 bg-white/85 px-4 py-2.5 shadow-romantic backdrop-blur-md"
          >
            <button
              onClick={togglePlay}
              aria-label={playing ? 'Pause music' : 'Play music'}
              className="rounded-full p-1.5 text-[#701F35] transition-colors hover:bg-[#F8E4E8]"
            >
              {playing ? <Volume2 className="h-5 w-5" /> : <Music2 className="h-5 w-5" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Music volume"
              className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-[#F8E4E8] accent-[#A0243A]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          if (!open) {
            setOpen(true);
            if (!playing) togglePlay();
          } else {
            setOpen(false);
          }
        }}
        aria-label="Toggle background music"
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B77A]/50 bg-white/85 text-[#701F35] shadow-romantic backdrop-blur-md"
      >
        {playing && !open ? <Volume2 className="h-5 w-5" /> : !playing && !open ? <VolumeX className="h-5 w-5" /> : <X className="h-5 w-5" />}
        {playing && (
          <span className="absolute inset-0 animate-ping rounded-full border border-[#D6B77A]/50" />
        )}
      </motion.button>
    </div>
  );
}
