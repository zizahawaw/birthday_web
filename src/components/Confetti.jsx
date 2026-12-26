import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CONFETTI_COLORS = [
  '#E8A6C1',
  '#FCE4ED',
  '#C87596',
  '#F9D5E5',
  '#F6B8D0',
  '#FFF0F5',
  '#E5B887',
];

export default function Confetti({ active }) {
  const pieces = useMemo(() => {
    return Array.from({ length: 48 }, (_, index) => {
      const left = (index * 2.1 + (index % 5) * 3.7) % 100;
      const delay = (index % 8) * 0.08;
      const duration = 2.6 + (index % 5) * 0.45;
      const size = 8 + (index % 4) * 3;
      const rotate = (index % 2 === 0 ? 1 : -1) * (180 + (index % 6) * 45);
      const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
      const isCircle = index % 4 === 0;

      return { id: index, left, delay, duration, size, rotate, color, isCircle };
    });
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {pieces.map((piece) => (
            <motion.span
              key={piece.id}
              initial={{
                y: -30,
                x: 0,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                y: '105vh',
                x: [0, 24, -20, 14, 0],
                opacity: [1, 1, 0.9, 0],
                rotate: piece.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: piece.duration,
                delay: piece.delay,
                ease: 'easeOut',
              }}
              style={{
                left: `${piece.left}%`,
                width: piece.size,
                height: piece.isCircle ? piece.size : piece.size * 0.55,
                backgroundColor: piece.color,
                borderRadius: piece.isCircle ? '9999px' : '3px',
              }}
              className="absolute top-0 shadow-xs"
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
