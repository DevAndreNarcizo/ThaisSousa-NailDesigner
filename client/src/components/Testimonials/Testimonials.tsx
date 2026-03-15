import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Instagram } from 'lucide-react'
import { useInView } from '../../hooks/useInView'

const testimonials = [
  { id: '1', name: 'clarasilva15f', text: 'Ta linda arrasou querida' },
  { id: '2', name: 'i_rosey_sntss2', text: 'Lindo trabalho 👏👏' },
  { id: '3', name: 'sandy_miekosato', text: 'Perfeita 😍' },
  { id: '4', name: 'millenaoliver495', text: 'Quem arrasa é ela ❤️💅' },
  { id: '5', name: 'lyalara', text: 'A melhor 😍❤️' },
  { id: '6', name: 'clinicathaysamedeiros', text: 'Arrasou 🔥👏👏👏' },
]

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-label="Avaliação: 5 de 5 estrelas" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="fill-primary text-primary" aria-hidden="true" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [sectionRef, inView] = useInView<HTMLElement>()

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1))

  useEffect(() => {
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="depoimentos"
      className="py-24 md:py-28 bg-bg"
      aria-label="Depoimentos de clientes"
    >
      <div className="section-padding section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="section-title mb-4">Depoimentos</p>
          <h2 className="heading-lg">
            O que as minhas{' '}
            <span className="text-primary">clientes dizem</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Card */}
          <div className="overflow-hidden">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-dark rounded-2xl p-8 md:p-10 shadow-soft"
            >
              <div className="font-playfair text-6xl text-primary/30 leading-none mb-3 select-none" aria-hidden="true">
                "
              </div>

              <p className="font-lato text-base text-secondary/70 leading-relaxed mb-6 italic">
                {testimonials[current].text}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Instagram size={15} className="text-primary" aria-hidden="true" />
                  <p className="font-playfair text-sm font-semibold text-white">
                    @{testimonials[current].name}
                  </p>
                </div>
                <StarRating />
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-full border border-secondary hover:border-primary text-text-main/40 hover:text-primary flex items-center justify-center transition-all duration-200"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Selecionar depoimento">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Depoimento ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 bg-primary' : 'w-1.5 bg-secondary'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-full border border-secondary hover:border-primary text-text-main/40 hover:text-primary flex items-center justify-center transition-all duration-200"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
