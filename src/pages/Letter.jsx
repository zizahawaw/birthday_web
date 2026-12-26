import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Envelope from '../components/Envelope';

export default function Letter() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-4xl px-4 pt-8 pb-24 text-center sm:px-6 sm:pt-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1]/50 bg-[#FCE4ED]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#C87596] uppercase">
          <Heart className="h-3.5 w-3.5 fill-[#C87596]" />
          Surprise Letter
        </span>

        <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#795467] sm:text-5xl">
          A Little Letter for You.
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-base text-[#795467]/85">
          Klik amplopnya untuk membaca pesan kecil yang ditulis dengan penuh
          kasih sayang ♡
        </p>
      </motion.div>

      <Envelope />
    </motion.section>
  );
}
