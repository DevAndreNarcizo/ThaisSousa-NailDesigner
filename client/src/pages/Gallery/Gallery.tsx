import { motion } from 'framer-motion'
import GalleryGrid from '../../components/GalleryGrid/GalleryGrid'

export default function Gallery() {
  return (
    <>
      {/* Page Header */}
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="section-padding section-container text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-title mb-4"
          >
            Portfólio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg mb-4"
          >
            Trabalhos que{' '}
            <span className="text-primary">falam por si</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-lato text-sm text-text-main/65 max-w-lg mx-auto leading-relaxed"
          >
            Uma seleção dos meus trabalhos favoritos. Cada imagem representa horas de dedicação e amor pelo que faço.
          </motion.p>
        </div>
      </div>

      {/* Gallery */}
      <section className="py-20 md:py-24 bg-bg" aria-label="Galeria de trabalhos">
        <div className="section-padding section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GalleryGrid />
          </motion.div>
        </div>
      </section>
    </>
  )
}
