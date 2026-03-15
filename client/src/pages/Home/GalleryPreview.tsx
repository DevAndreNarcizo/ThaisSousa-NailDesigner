import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ZoomIn, ArrowRight } from 'lucide-react'
import { useInView } from '../../hooks/useInView'

const PREVIEW_IMAGES = [
  { src: '/assets/unha-alongamento-natural-no-mold-f1.jpeg',  alt: 'Alongamento natural no Molde F1',       span: 'row-span-2' },
  { src: '/assets/unha-alongamento-natural-na-fibra.jpeg',    alt: 'Alongamento natural na Fibra de Vidro', span: '' },
  { src: '/assets/unha-esmaltação-em-gel.jpeg',               alt: 'Esmaltação em gel',                     span: '' },
  { src: '/assets/unha-esmaltação-em-gel-1.jpeg',             alt: 'Esmaltação em gel',                     span: '' },
  { src: '/assets/unha-decoração-simples.jpeg',               alt: 'Decoração simples',                     span: '' },
]

export default function GalleryPreview() {
  const [sectionRef, inView] = useInView<HTMLElement>()
  const navigate = useNavigate()

  return (
    <section ref={sectionRef} id="galeria" className="py-24 md:py-32 bg-secondary/30" aria-label="Galeria de trabalhos">
      <div className="section-padding section-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="max-w-lg"
          >
            <p className="section-title mb-4">Galeria</p>
            <h2 className="heading-lg">
              Cada nail art conta{' '}
              <span className="text-primary">uma história única</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button
              onClick={() => navigate('/galeria')}
              className="btn-ghost flex items-center gap-1.5 text-primary hover:gap-3 transition-all"
            >
              Ver galeria completa
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] md:auto-rows-[220px] gap-3 md:gap-4">
          {PREVIEW_IMAGES.map((image, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => navigate('/galeria')}
              className={`group relative overflow-hidden rounded-2xl bg-secondary ${image.span}`}
              aria-label={`Ver galeria — ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn size={18} className="text-white" aria-hidden="true" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
