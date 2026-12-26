import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles } from 'lucide-react';

const sizeClasses = {
  tall: 'sm:col-span-1 sm:row-span-2',
  wide: 'sm:col-span-2',
  medium: 'sm:col-span-1',
  small: 'sm:col-span-1',
};

const aspectClasses = {
  tall: 'aspect-[3/4] sm:aspect-[3/4]',
  wide: 'aspect-[4/3] sm:aspect-[16/10]',
  medium: 'aspect-[4/5]',
  small: 'aspect-square',
};

export default function PhotoGallery({ photos }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, photos.length]);

  return (
    <>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <motion.article
            key={photo.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
            style={{ rotate: `${photo.tilt || 0}deg` }}
            onClick={() => setSelectedIndex(index)}
            className={`group relative cursor-pointer rounded-2xl bg-white p-3.5 pb-5 polaroid-shadow transition-shadow duration-300 hover:shadow-xl ${
              sizeClasses[photo.size] || ''
            }`}
          >
            {/* Washi tape top accent */}
            <div
              className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-xs opacity-90"
              aria-hidden="true"
            />

            {/* Tag badge */}
            {photo.tag && (
              <span className="absolute top-6 right-6 z-10 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#C87596] backdrop-blur-xs">
                <Sparkles className="h-3 w-3" />
                {photo.tag}
              </span>
            )}

            <div
              className={`overflow-hidden rounded-xl bg-[#FCE4ED]/40 ${
                aspectClasses[photo.size] || 'aspect-[4/5]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-3.5 px-1 text-left">
              <p className="font-serif text-base font-semibold text-[#795467]">
                {photo.caption}
              </p>
              {photo.note && (
                <p className="mt-1 text-xs leading-relaxed text-[#795467]/75">
                  {photo.note}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#795467]/55 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white p-4 pb-6 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                aria-label="Close photo"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE4ED] text-[#C87596] transition hover:bg-[#E8A6C1] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-[#FFF8FB]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[65vh] w-full object-contain"
                />

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + photos.length) % photos.length
                    )
                  }
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#C87596] shadow-md backdrop-blur-xs transition hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % photos.length)
                  }
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#C87596] shadow-md backdrop-blur-xs transition hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4 px-1 text-left">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#795467]">
                    {selectedPhoto.caption}
                  </h3>
                  {selectedPhoto.note && (
                    <p className="mt-1 text-sm text-[#795467]/80">
                      {selectedPhoto.note}
                    </p>
                  )}
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FCE4ED] px-3 py-1 text-xs font-medium text-[#C87596]">
                  <Heart className="h-3 w-3 fill-[#C87596]" />
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
