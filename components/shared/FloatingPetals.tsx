import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type PetalProps = {
  count?: number;
  colors?: string[];
  className?: string;
  opacity?: number;
};

function PetalShape({ color, opacity }: { color: string; opacity: number }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" style={{ opacity }} aria-hidden>
      <path
        d="M12 2C7 6 4 10.5 4 14.5 4 19 7.6 22 12 22s8-3 8-7.5C20 10.5 17 6 12 2z"
        fill={color}
      />
      <path d="M12 4v16" stroke="rgba(120,60,70,0.12)" strokeWidth="0.8" />
    </svg>
  );
}

export default function FloatingPetals({
  count = 14,
  colors = ['#FFFFFF', '#FDF3F5', '#F8E4E8', '#F5EBDD'],
  className = '',
  opacity = 0.9,
}: PetalProps) {
  const reduceMotion = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 11 + Math.random() * 12,
        size: 0.55 + Math.random() * 0.9,
        drift: (Math.random() - 0.5) * 160,
        color: colors[i % colors.length],
        sway: 2.5 + Math.random() * 4,
      })),
    [count, colors]
  );

  if (reduceMotion) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-[-40px]"
          style={{ left: `${p.left}%`, scale: p.size }}
          animate={{
            y: ['-5vh', '108vh'],
            x: [0, p.drift, 0],
            rotate: [0, 200 * (p.drift > 0 ? 1 : -1)],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{
              duration: p.sway * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <PetalShape color={p.color} opacity={opacity} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
