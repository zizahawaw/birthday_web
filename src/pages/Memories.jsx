import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Camera, Heart } from 'lucide-react';
import PhotoGallery from '../components/PhotoGallery';
import { togetherPhotos } from '../data/photos';

export default function Memories() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-5xl px-4 pt-8 pb-24 sm:px-6 sm:pt-12"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1]/50 bg-[#FCE4ED]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#C87596] uppercase">
          <Camera className="h-3.5 w-3.5" />
          Our Scrapbook
        </span>

        <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#795467] sm:text-5xl">
          Moments to Remember.
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[#795467]/85">
          Kumpulan potongan tawa, obrolan hangat, dan kebersamaan kita. Klik
          foto mana saja untuk melihatnya lebih dekat ♡
        </p>
      </motion.div>

      {/* Scrapbook Polaroid Gallery */}
      <div className="mt-12">
        <PhotoGallery photos={togetherPhotos} />
      </div>

      {/* Bottom Next Step */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mx-auto mt-16 flex max-w-xl flex-col items-center rounded-3xl p-6 text-center sm:p-8"
      >
        <Heart className="h-6 w-6 fill-[#FCE4ED] text-[#C87596]" />
        <h2 className="mt-2 font-serif text-2xl font-semibold text-[#795467]">
          Siap buat tiup lilin?
        </h2>
        <p className="mt-1.5 text-sm text-[#795467]/80">
          Setelah mengenang momen bersama, yuk buat satu harapan indah untuk tahun barumu.
        </p>
        <Link
          to="/wish"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A6C1] to-[#C87596] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          Make a Wish
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </motion.section>
  );
}
