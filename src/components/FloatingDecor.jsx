import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

const floatingItems = [
  { id: 1, type: 'heart', top: '12%', left: '6%', size: 18, duration: 7, delay: 0 },
  { id: 2, type: 'sparkle', top: '20%', right: '8%', size: 20, duration: 6.5, delay: 0.8 },
  { id: 3, type: 'star', top: '42%', left: '4%', size: 16, duration: 8, delay: 1.4 },
  { id: 4, type: 'bow', top: '34%', right: '5%', size: 26, duration: 7.5, delay: 0.4 },
  { id: 5, type: 'flower', top: '65%', left: '7%', size: 22, duration: 8.5, delay: 1.1 },
  { id: 6, type: 'heart', top: '76%', right: '9%', size: 16, duration: 6.8, delay: 0.6 },
  { id: 7, type: 'sparkle', top: '86%', left: '15%', size: 18, duration: 7.2, delay: 1.8 },
  { id: 8, type: 'star', top: '10%', left: '48%', size: 14, duration: 9, delay: 2.1 },
];

function RibbonBow({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 20C14 13 6 12 6 18C6 23 14 23 20 20Z"
        fill="#FCE4ED"
        stroke="#E8A6C1"
        strokeWidth="1.6"
      />
      <path
        d="M20 20C26 13 34 12 34 18C34 23 26 23 20 20Z"
        fill="#FCE4ED"
        stroke="#E8A6C1"
        strokeWidth="1.6"
      />
      <path
        d="M18 22L12 33M22 22L28 33"
        stroke="#E8A6C1"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="3" fill="#C87596" />
    </svg>
  );
}

function SoftFlower({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="18"
          cy="9"
          rx="4.2"
          ry="6.8"
          fill="#FCE4ED"
          stroke="#E8A6C1"
          strokeWidth="1.2"
          transform={`rotate(${deg} 18 18)`}
        />
      ))}
      <circle cx="18" cy="18" r="3.6" fill="#E8A6C1" />
    </svg>
  );
}

export default function FloatingDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft pastel ambient blobs */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FCE4ED]/70 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-[#E8A6C1]/20 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#FCE4ED]/60 blur-3xl" />

      {floatingItems.map((item) => (
        <motion.div
          key={item.id}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          animate={{
            y: [0, -14, 0],
            rotate: [-4, 6, -4],
            opacity: [0.5, 0.85, 0.5],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
          className="absolute hidden sm:block"
        >
          {item.type === 'heart' && (
            <Heart
              style={{ width: item.size, height: item.size }}
              className="fill-[#FCE4ED] text-[#E8A6C1]"
            />
          )}
          {item.type === 'sparkle' && (
            <Sparkles
              style={{ width: item.size, height: item.size }}
              className="text-[#E8A6C1]"
            />
          )}
          {item.type === 'star' && (
            <Star
              style={{ width: item.size, height: item.size }}
              className="fill-[#FCE4ED] text-[#E8A6C1]"
            />
          )}
          {item.type === 'bow' && <RibbonBow size={item.size} />}
          {item.type === 'flower' && <SoftFlower size={item.size} />}
        </motion.div>
      ))}
    </div>
  );
}
