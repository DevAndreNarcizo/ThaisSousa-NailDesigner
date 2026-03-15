import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Droplets, Shield, Wrench, Paintbrush } from 'lucide-react'
import ServiceCard from '../../components/ServiceCard/ServiceCard'
import { useInView } from '../../hooks/useInView'

const SERVICES = [
  {
    id: 'alongamento',
    icon: Sparkles,
    title: 'Alongamento Molde F1 / Fibra de Vidro',
    description: 'Técnica exclusiva de alongamento com molde F1 ou fibra de vidro. Resultado natural, resistente e impecável.',
    highlight: true,
  },
  {
    id: 'banho-gel',
    icon: Droplets,
    title: 'Banho de Gel',
    description: 'Brilho intenso e proteção extra para suas unhas naturais com acabamento impecável e duradouro.',
    highlight: false,
  },
  {
    id: 'blindagem',
    icon: Shield,
    title: 'Blindagem',
    description: 'Reforço e proteção das unhas naturais com gel, garantindo mais resistência e durabilidade.',
    highlight: false,
  },
  {
    id: 'manutencao',
    icon: Wrench,
    title: 'Manutenção',
    description: 'Reequilíbrio e manutenção para manter suas unhas sempre impecáveis e no ponto ideal.',
    highlight: false,
  },
  {
    id: 'esmalte-gel',
    icon: Sparkles,
    title: 'Esmaltação em Gel',
    description: 'Esmaltação de longa duração com acabamento brilhante ou fosco. Sem descascamento por até 3 semanas.',
    highlight: false,
  },
  {
    id: 'esmalte-normal',
    icon: Paintbrush,
    title: 'Esmaltação Normal',
    description: 'Esmaltação tradicional com acabamento perfeito e variedade de cores para todos os gostos.',
    highlight: false,
  },
]

export default function ServicesPreview() {
  const [sectionRef, inView] = useInView<HTMLElement>()
  const navigate = useNavigate()

  return (
    <section ref={sectionRef} id="servicos" className="py-24 md:py-32 bg-bg" aria-label="Nossos serviços">
      <div className="section-padding section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="section-title mb-4">Serviços</p>
          <h2 className="heading-lg mb-4">
            Tudo que você precisa para{' '}
            <span className="text-primary">unhas perfeitas</span>
          </h2>
          <p className="font-lato text-sm text-text-main/65 leading-relaxed">
            Técnicas modernas e produtos premium para garantir resultados que duram e encantam.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              highlight={service.highlight}
              delay={i * 0.08}
              inView={inView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mt-10"
        >
          <button onClick={() => navigate('/servicos')} className="btn-outline">
            Ver todos os serviços
          </button>
        </motion.div>
      </div>
    </section>
  )
}
