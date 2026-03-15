import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import type { GalleryImage, GalleryCategory } from '../../types'

const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', src: '/assets/unha-alongamento-natural-no-mold-f1.jpeg',  alt: 'Alongamento natural no Molde F1',   category: 'acrilico', width: 600, height: 600 },
  { id: '2', src: '/assets/unha-alongamento-natural-na-fibra.jpeg',    alt: 'Alongamento natural na Fibra de Vidro', category: 'acrilico', width: 600, height: 600 },
  { id: '3', src: '/assets/unha-esmaltação-em-gel.jpeg',               alt: 'Esmaltação em gel',                 category: 'gel',      width: 600, height: 600 },
  { id: '4', src: '/assets/unha-esmaltação-em-gel-1.jpeg',             alt: 'Esmaltação em gel',                 category: 'gel',      width: 600, height: 600 },
  { id: '5', src: '/assets/unha-decoração-simples.jpeg',               alt: 'Decoração simples',                 category: 'nailart',  width: 600, height: 600 },
  { id: '6', src: '/assets/unha-decoração-simples-1.jpeg',             alt: 'Decoração simples',                 category: 'nailart',  width: 600, height: 600 },
]

const FILTERS: { label: string; value: GalleryCategory }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Alongamento', value: 'acrilico' },
  { label: 'Esmaltação em Gel', value: 'gel' },
  { label: 'Decoração', value: 'nailart' },
]

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('todos')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered =
    activeFilter === 'todos'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeFilter)

  const lightboxSlides = filtered.map((img) => ({ src: img.src, alt: img.alt }))

  return (
    <div className="flex flex-col gap-8">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Filtros de galeria">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            aria-pressed={activeFilter === filter.value}
            className={`px-5 py-2 rounded-full font-lato text-sm font-medium transition-all duration-300
              ${activeFilter === filter.value
                ? 'bg-primary text-white shadow-soft'
                : 'bg-white text-text-main border border-secondary hover:border-primary hover:text-primary'
              }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((image, index) => (
            <motion.button
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-secondary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              aria-label={`Ampliar: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn size={18} className="text-white" aria-hidden="true" />
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={lightboxSlides}
        styles={{
          container: { backgroundColor: 'rgba(26, 26, 26, 0.95)' },
        }}
      />
    </div>
  )
}
