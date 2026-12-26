import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gift, Heart, Images, Sparkles, Star } from 'lucide-react';
import { soloPhotos } from '../data/photos';

export default function Home() {
  const heroPhoto = soloPhotos[0];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-5xl px-4 pt-8 pb-24 sm:px-6 sm:pt-12"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Editorial Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1]/50 bg-[#FCE4ED]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#C87596] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Birthday Tribute Edition
          </span>

          <h1 className="mt-5 font-serif text-4xl leading-tight font-bold tracking-tight text-[#795467] sm:text-5xl lg:text-6xl">
            Happy Birthday,{' '}
            <span className="relative inline-block text-[#C87596]">
              Reta!
              <motion.span
                animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="ml-2 inline-block align-top text-2xl sm:text-3xl"
                aria-hidden="true"
              >
                ♡
              </motion.span>
            </span>
          </h1>

          <p className="mt-3 font-serif text-xl italic text-[#C87596] sm:text-2xl">
            A little world made just for you.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#795467]/85 lg:mx-0">
            Hari ini seluruh semesta kecil ini dibuat khusus untuk merayakanmu—senyummu,
            tawamu, kebaikan hatimu, dan semua langkah indah yang sudah dan akan
            kamu jalani. Semoga hari ulang tahunmu sehangat cahaya lilin dan
            semanis semua kenangan baik yang menantimu.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <Link
              to="/wish"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A6C1] to-[#C87596] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Gift className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Open Your Surprise
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/memories"
              className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#C87596] shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCE4ED]"
            >
              <Images className="h-4 w-4" />
              Explore Memories
            </Link>
          </div>

          {/* Tagline */}
          <p className="mt-8 border-l-2 border-[#E8A6C1] pl-3.5 text-left font-serif text-sm italic text-[#795467]/80">
            &ldquo;First, celebrate her. Then, celebrate all the beautiful memories we made together. ♡&rdquo;
          </p>
        </motion.div>

        {/* Right Editorial Solo Photo Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-6"
        >
          {/* Decorative Soft Aura */}
          <div
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#FCE4ED] via-[#E8A6C1]/30 to-[#FFF8FB] blur-2xl"
            aria-hidden="true"
          />

          {/* Supporting Scrapbook Mini Card (Top Left) */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-card absolute -top-4 -left-2 z-20 hidden -rotate-6 rounded-2xl px-4 py-2.5 sm:block"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C87596]">
              <Star className="h-3.5 w-3.5 fill-[#E8A6C1] text-[#C87596]" />
              <span>Birthday Girl</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#795467]/80">
              Main character today ✨
            </p>
          </motion.div>

          {/* Main Solo Polaroid Frame */}
          {heroPhoto && (
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-sm rotate-1 rounded-2xl bg-white p-4 pb-6 polaroid-shadow"
            >
              {/* Washi tape */}
              <div
                className="washi-tape absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-xs"
                aria-hidden="true"
              />

              {/* Ribbon Bow Corner Accent */}
              <svg
                width="44"
                height="44"
                viewBox="0 0 40 40"
                fill="none"
                className="absolute -top-4 -right-4 z-20 drop-shadow-xs"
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
                <circle cx="20" cy="20" r="3.2" fill="#C87596" />
              </svg>

              <div className="overflow-hidden rounded-xl bg-[#FCE4ED]/40">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-serif text-lg font-semibold text-[#795467]">
                  {heroPhoto.caption}
                </p>
                <p className="mt-1 text-xs text-[#795467]/75">
                  {heroPhoto.subcaption}
                </p>
              </div>
            </motion.div>
          )}

          {/* Supporting Scrapbook Mini Card (Bottom Right) */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="glass-card absolute -right-2 -bottom-4 z-20 hidden rotate-3 rounded-2xl px-4 py-3 sm:block"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C87596]">
              <Heart className="h-4 w-4 fill-[#E8A6C1] text-[#C87596]" />
              <span>Made with love</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#795467]/80">
              For Reta&apos;s special day 🌸
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
