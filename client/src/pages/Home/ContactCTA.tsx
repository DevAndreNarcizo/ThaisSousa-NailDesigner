import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Calendar, MessageCircle } from 'lucide-react'
import { useInView } from '../../hooks/useInView'

const WHATSAPP_NUMBER = '5562994076948'
const WHATSAPP_MESSAGE = 'Olá, Thais! Vim pelo seu site e gostaria de agendar um horário. 💅'

export default function ContactCTA() {
  const [sectionRef, inView] = useInView<HTMLElement>()
  const navigate = useNavigate()

  return (
    <section ref={sectionRef} className="py-24 md:py-28 bg-dark relative overflow-hidden" aria-label="Agendar horário">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="section-padding section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="section-title text-primary/80 mb-4">Vamos conversar?</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-white leading-tight mb-6 text-balance">
            Pronta para ter as unhas dos seus{' '}
            <span className="text-primary">sonhos?</span>
          </h2>
          <p className="font-lato text-sm text-secondary/60 leading-relaxed mb-10 max-w-md mx-auto">
            Agende seu horário e deixa o resto comigo. Vamos criar algo especial juntas!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contato')}
              className="btn-primary"
              aria-label="Ir para formulário de agendamento"
            >
              <Calendar size={16} aria-hidden="true" />
              Agendar Horário
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline border-white/20 text-white hover:bg-white/10 hover:border-white/40"
              aria-label="Contatar via WhatsApp"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
