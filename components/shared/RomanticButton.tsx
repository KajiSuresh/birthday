'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'gold';
  className?: string;
  disabled?: boolean;
};

export default function RomanticButton({
  children,
  onClick,
  variant = 'primary',
  className,
  disabled,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="inline-block"
    >
      <Button
        onClick={onClick}
        disabled={disabled}
        className={cn(
          'relative overflow-hidden rounded-full border px-8 py-6 text-base tracking-wide shadow-romantic transition-colors sm:text-lg',
          variant === 'primary' &&
            'border-transparent bg-[#A0243A] font-medium text-[#FFFDF8] hover:bg-[#701F35]',
          variant === 'gold' &&
            'border-transparent bg-gradient-to-r from-[#C9A86A] to-[#D6B77A] font-medium text-[#4A2B33] hover:from-[#B9954E] hover:to-[#C9A86A]',
          variant === 'ghost' &&
            'border-[#D6B77A]/60 bg-white/60 text-[#701F35] shadow-none hover:bg-[#F8E4E8]/80',
          className
        )}
      >
        {children}
      </Button>
    </motion.div>
  );
}
