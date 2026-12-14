'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Heart, Loader2 } from 'lucide-react';
import FloatingPetals from '@/components/shared/FloatingPetals';
import RomanticButton from '@/components/shared/RomanticButton';
import { passwordStage } from '@/data/birthday-content';

type Props = { onUnlocked: () => void };

export default function PasswordScreen({ onUnlocked }: Props) {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!password.trim() || loading) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({ success: false }));
      if (res.ok && data.success) {
        onUnlocked();
      } else {
        setError(true);
        setPassword('');
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cinematic-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <FloatingPetals count={7} opacity={0.5} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D6B77A]/50 bg-white/80 shadow-romantic"
      >
        <Lock className="h-7 w-7 text-[#A0243A]" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-8 max-w-md text-center font-serif-display text-2xl italic leading-relaxed text-[#701F35] sm:text-3xl"
      >
        {passwordStage.title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 mt-10 w-full max-w-sm"
      >
        <div
          className={`flex items-center gap-2 rounded-full border bg-white/85 px-5 py-4 shadow-romantic backdrop-blur-sm transition-colors ${
            error ? 'border-[#A0243A]' : 'border-[#D6B77A]/50'
          }`}
        >
          <Heart className={`h-4 w-4 shrink-0 ${error ? 'fill-[#A0243A] text-[#A0243A]' : 'text-[#D6B77A]'}`} />
          <input
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder={passwordStage.placeholder}
            aria-label="Secret password"
            autoFocus
            className="w-full bg-transparent font-serif-display text-lg tracking-wide text-[#4A2B33] outline-none placeholder:text-[#4A2B33]/35"
          />
          <button
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="shrink-0 text-[#B9954E] transition-colors hover:text-[#701F35]"
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-center font-script text-xl text-[#A0243A]"
            >
              {passwordStage.wrongMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-6 text-center">
          <RomanticButton onClick={submit} disabled={loading || !password.trim()}>
            <span className="flex items-center gap-2">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Lock className="h-5 w-5" />}
              {passwordStage.unlockButton}
            </span>
          </RomanticButton>
        </div>

        <p className="mt-6 text-center text-xs tracking-wide text-[#4A2B33]/50">{passwordStage.hint}</p>
      </motion.div>
    </div>
  );
}
