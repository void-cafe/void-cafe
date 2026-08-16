import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useGallery } from '@/hooks/useContent'

// Asymmetric span pattern for editorial feel
const SPANS = [
  'sm:col-span-2 sm:row-span-2',
  'sm:col-span-1 sm:row-span-1',
  'sm:col-span-1 sm:row-span-1',
  'sm:col-span-1 sm:row-span-2',
  'sm:col-span-2 sm:row-span-1',
  'sm:col-span-1 sm:row-span-1',
  'sm:col-span-1 sm:row-span-1',
  'sm:col-span-1 sm:row-span-1',
]

export default function Gallery() {
  const { data: images } = useGallery()
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-28 sm:py-36 bg-void-charcoal">
      <div className="container-void">
        <p className="eyebrow mb-6">Gallery</p>
        <h2 className="section-heading mb-16">A closer look at VOID.</h2>

        <div className="grid sm:grid-cols-4 auto-rows-[220px] gap-3">
          {images.map((img, i) => (
            <motion.button
              key={img.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              onClick={() => setLightbox(i)}
              className={`relative overflow-hidden group focus-ring ${SPANS[i % SPANS.length]}`}
            >
              <img
                src={img.image_url}
                alt={img.caption ?? 'VOID.CAFE'}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-void group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-void-black/0 group-hover:bg-void-black/30 transition-colors duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-void-black/95 flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              src={images[lightbox].image_url}
              alt={images[lightbox].caption ?? ''}
              className="max-h-[85vh] max-w-full object-contain"
            />
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute top-6 right-6 text-void-white text-3xl leading-none focus-ring"
            >
              &times;
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
