import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

const HERO_IMAGE = '/assets/unha-inicio-1.jpeg'

const WHATSAPP_NUMBER = '5562994076948'
const WHATSAPP_MESSAGE = 'Olá, Thais! Vim pelo seu site e gostaria de agendar um horário. 💅'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Seção principal"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-dark">
        <img
          src={HERO_IMAGE}
          alt="Nail art elegante"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark/75 via-dark/50 to-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />
      </div>

      {/* Decorative Gold Line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-12 md:left-20 top-32 bottom-32 w-px bg-gradient-to-b from-transparent via-primary to-transparent origin-top hidden lg:block"
      />

      {/* Content */}
      <div className="relative z-10 section-padding section-container w-full">
        <div className="max-w-2xl">
          {/* Tag line */}
          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-2 mb-6"
          >
            <Sparkles size={14} className="text-primary" aria-hidden="true" />
            <span className="font-cormorant text-xs tracking-[0.3em] uppercase text-primary/90">
              Nail Design Exclusivo
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            custom={0.35}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-playfair text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.05] text-white mb-6 text-balance"
          >
            Unhas que{' '}
            <em className="not-italic text-primary">contam</em>{' '}
            a sua história
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={0.5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-lato text-base md:text-lg text-white/75 leading-relaxed mb-10 max-w-lg"
          >
            Nail design exclusivo, feito com precisão e cuidado para realçar a sua beleza em cada detalhe.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={0.65}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => navigate('/galeria')}
              className="btn-primary"
              aria-label="Ver galeria de trabalhos"
            >
              Ver Trabalhos
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline border-white/50 text-white hover:bg-white hover:text-dark hover:border-white"
              aria-label="Agendar via WhatsApp"
            >
              Agendar Agora
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-cormorant text-xs tracking-widest uppercase text-white/40">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}

