import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MailOpen, RotateCcw, Sparkles } from 'lucide-react';

const LETTER_PARAGRAPHS = [
  'Selamat ulang tahun, Reta sayang ♡',
  'Di hari spesial ini, aku cuma mau bilang betapa bersyukurnya aku punya sahabat sebaik dan sehangat kamu. Terima kasih sudah selalu hadir, mendengarkan cerita-cerita randomku, dan bikin hari-hari biasa terasa jauh lebih berwarna.',
  'Doaku di usia barumu ini sederhana tapi tulus: semoga kamu selalu diberi kesehatan yang baik, hati yang tenang, dan kebahagiaan yang nggak ada habisnya.',
  'Semoga setiap langkahmu ke depan—baik dalam pendidikan, karier, maupun semua impian yang diam-diam kamu perjuangkan—selalu dimudahkan dan dibukakan jalan terbaik.',
  'Semoga kamu juga selalu dikelilingi orang-orang baik yang tulus menyayangimu, menghargaimu, dan menjaga senyummu seperti kamu selalu menjaga orang-orang di sekitarmu.',
  'Ingat selalu ya, Reta: kamu layak mendapatkan semua hal-hal baik di dunia ini. Selamat bertumbuh, selamat bersinar, dan selamat merayakan dirimu sendiri hari ini!',
];

export default function Envelope() {
  const [isOpen, setIsOpen] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setRevealedCount(0);
      return undefined;
    }

    if (revealedCount >= LETTER_PARAGRAPHS.length) return undefined;

    const timer = setTimeout(
      () => setRevealedCount((prev) => prev + 1),
      revealedCount === 0 ? 450 : 650
    );

    return () => clearTimeout(timer);
  }, [isOpen, revealedCount]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -12 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center"
          >
            {/* Interactive Pink Envelope */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => setIsOpen(true)}
              className="relative h-56 w-80 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#E8A6C1] bg-gradient-to-b from-[#FCE4ED] to-[#F7D1E0] shadow-xl sm:h-64 sm:w-96"
            >
              {/* Envelope flap */}
              <div
                className="absolute inset-x-0 top-0 h-32 border-b border-[#E8A6C1]/60 bg-gradient-to-b from-[#FFF8FB] to-[#FCE4ED]"
                style={{
                  clipPath: 'polygon(0 0, 50% 78%, 100% 0)',
                }}
              />

              {/* Bottom diagonal folds */}
              <div
                className="absolute inset-0 bg-[#F9D6E4]/65"
                style={{
                  clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)',
                }}
              />

              {/* Wax Heart Seal */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#E8A6C1] to-[#C87596] text-white shadow-lg ring-4 ring-white/80"
              >
                <Heart className="h-6 w-6 fill-white" />
              </motion.div>

              <p className="absolute right-0 bottom-4 left-0 text-center font-serif text-sm italic text-[#795467]">
                For Reta, with love ♡
              </p>
            </motion.div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsOpen(true)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8A6C1] to-[#C87596] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
            >
              <MailOpen className="h-4 w-4" />
              Open Your Letter
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="open-letter"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="glass-card relative w-full rounded-3xl bg-white/90 p-7 text-left shadow-xl sm:p-10"
          >
            {/* Decorative Header */}
            <div className="mb-6 flex items-center justify-between border-b border-[#FCE4ED] pb-4">
              <div className="flex items-center gap-2 text-[#C87596]">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold tracking-widest uppercase">
                  A Personal Note
                </span>
              </div>
              <Heart className="h-5 w-5 fill-[#FCE4ED] text-[#C87596]" />
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#795467] sm:text-base">
              {LETTER_PARAGRAPHS.slice(0, revealedCount).map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className={
                    idx === 0
                      ? 'font-serif text-xl font-semibold text-[#C87596] sm:text-2xl'
                      : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {revealedCount >= LETTER_PARAGRAPHS.length && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FCE4ED] pt-5"
              >
                <div>
                  <p className="font-serif text-lg italic text-[#C87596]">
                    With all my love,
                  </p>
                  <p className="text-sm text-[#795467]/80">
                    Your best friend, always ♡
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8A6C1] bg-[#FFF8FB] px-4 py-2 text-xs font-medium text-[#C87596] transition hover:bg-[#FCE4ED]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Tutup Amplop
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
