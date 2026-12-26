import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, RotateCcw, Sparkles, Wind, MailOpen, ArrowRight } from 'lucide-react';
import Confetti from '../components/Confetti';

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4200);
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setShowConfetti(false);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-4xl px-4 pt-8 pb-24 text-center sm:px-6 sm:pt-12"
    >
      <Confetti active={showConfetti} />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1]/50 bg-[#FCE4ED]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#C87596] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Birthday Ritual
        </span>

        <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#795467] sm:text-5xl">
          Make a Wish, Reta!
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-base text-[#795467]/85">
          Pejamkan mata sebentar, simpan doa terbaikmu di dalam hati, lalu tiup
          lilinnya ya ♡
        </p>
      </motion.div>

      {/* Interactive SVG Cake Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="glass-card mx-auto mt-10 max-w-lg rounded-3xl px-6 py-10 sm:px-10"
      >
        <div className="relative mx-auto flex justify-center">
          <svg
            viewBox="0 0 320 280"
            className="h-64 w-72 overflow-visible sm:h-72 sm:w-80"
            aria-label="Interactive birthday cake with three candles"
          >
            {/* Cake Plate */}
            <ellipse cx="160" cy="248" rx="126" ry="18" fill="#FCE4ED" stroke="#E8A6C1" strokeWidth="2" />
            <ellipse cx="160" cy="243" rx="108" ry="12" fill="#FFFFFF" />

            {/* Bottom Cake Tier */}
            <rect x="64" y="168" width="192" height="72" rx="18" fill="#F9D5E5" stroke="#E8A6C1" strokeWidth="2" />
            {/* Frosting Drips Bottom */}
            <path
              d="M64 182 Q80 198 96 182 Q112 198 128 182 Q144 200 160 182 Q176 198 192 182 Q208 198 224 182 Q240 196 256 182 L256 168 Q256 160 246 160 L74 160 Q64 160 64 168 Z"
              fill="#FFFFFF"
            />
            {/* Decorative Pearls */}
            {[86, 116, 145, 175, 204, 234].map((cx) => (
              <circle key={cx} cx={cx} cy="216" r="4" fill="#FFF8FB" stroke="#E8A6C1" strokeWidth="1" />
            ))}

            {/* Top Cake Tier */}
            <rect x="92" y="110" width="136" height="58" rx="16" fill="#FCE4ED" stroke="#E8A6C1" strokeWidth="2" />
            {/* Frosting Drips Top */}
            <path
              d="M92 124 Q106 138 120 124 Q134 138 148 124 Q162 140 176 124 Q190 138 204 124 Q216 136 228 124 L228 112 Q228 104 218 104 L102 104 Q92 104 92 112 Z"
              fill="#FFFFFF"
            />

            {/* Cute Bow on Cake */}
            <path d="M160 194 C146 184 136 186 138 195 C140 202 150 200 160 194 Z" fill="#C87596" />
            <path d="M160 194 C174 184 184 186 182 195 C180 202 170 200 160 194 Z" fill="#C87596" />
            <circle cx="160" cy="194" r="4" fill="#795467" />

            {/* Three Candles */}
            {[122, 160, 198].map((x, idx) => (
              <g key={x}>
                {/* Candle Stick */}
                <rect
                  x={x - 5}
                  y="68"
                  width="10"
                  height="40"
                  rx="4"
                  fill={idx === 1 ? '#C87596' : '#E8A6C1'}
                />
                {/* Candle Stripes */}
                <line x1={x - 4} y1="78" x2={x + 4} y2="74" stroke="#FFF8FB" strokeWidth="2" />
                <line x1={x - 4} y1="90" x2={x + 4} y2="86" stroke="#FFF8FB" strokeWidth="2" />
                {/* Wick */}
                <line x1={x} y1="68" x2={x} y2="60" stroke="#795467" strokeWidth="2" strokeLinecap="round" />

                {/* Flame or Smoke */}
                {candlesLit ? (
                  <g className="candle-flame">
                    <circle cx={x} cy="48" r="14" fill="rgba(255, 210, 130, 0.35)" />
                    <path
                      d={`M${x} 34 C${x + 8} 45 ${x + 7} 57 ${x} 59 C${x - 7} 57 ${x - 8} 45 ${x} 34 Z`}
                      fill="#FFB347"
                    />
                    <path
                      d={`M${x} 42 C${x + 4} 48 ${x + 3.5} 55 ${x} 57 C${x - 3.5} 55 ${x - 4} 48 ${x} 42 Z`}
                      fill="#FFF3B0"
                    />
                  </g>
                ) : (
                  <motion.path
                    initial={{ opacity: 0.8, y: 0 }}
                    animate={{ opacity: 0, y: -18 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    d={`M${x} 56 Q${x - 5} 46 ${x + 2} 38 Q${x + 6} 30 ${x - 1} 22`}
                    fill="none"
                    stroke="#C87596"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="2 3"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {candlesLit ? (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleBlowCandles}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A6C1] to-[#C87596] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
            >
              <Wind className="h-4 w-4" />
              Blow the Candles
            </motion.button>
          ) : (
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleRelight}
              className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1] bg-white px-6 py-3 text-sm font-semibold text-[#C87596] shadow-xs transition hover:bg-[#FCE4ED]"
            >
              <Flame className="h-4 w-4" />
              Nyalakan Lilin Lagi
              <RotateCcw className="h-3.5 w-3.5" />
            </motion.button>
          )}
        </div>

        {/* Wish Message after blowing candles */}
        <AnimatePresence>
          {!candlesLit && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.5 }}
              className="mt-7 rounded-2xl border border-[#FCE4ED] bg-[#FFF8FB] p-5"
            >
              <p className="font-serif text-xl font-semibold text-[#C87596]">
                Yeay! Happy Birthday, Reta! 🎉♡
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#795467]/85">
                Semoga semua doa dan harapan baik yang baru saja kamu bisikkan
                dalam hati satu per satu terkabul di tahun ini.
              </p>

              <Link
                to="/letter"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C87596] underline-offset-4 hover:underline"
              >
                <MailOpen className="h-4 w-4" />
                Baca Surat Spesial Untukmu
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
