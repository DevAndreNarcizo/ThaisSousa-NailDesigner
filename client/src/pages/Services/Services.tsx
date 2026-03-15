import { motion } from 'framer-motion'
import { Sparkles, Droplets, Shield, Wrench, Paintbrush } from 'lucide-react'
import ServiceCard from '../../components/ServiceCard/ServiceCard'
import { useInView } from '../../hooks/useInView'

const PRINCIPAIS = [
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
]

const OUTROS = [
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

export default function Services() {
  const [sectionRef, inView] = useInView<HTMLElement>()

  return (
    <>
      <div className="pt-32 pb-16 bg-secondary/30">
        <div className="section-padding section-container text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-title mb-4"
          >
            O que ofereço
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg mb-4"
          >
            Serviços <span className="text-primary">completos</span> em nail design
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-lato text-sm text-text-main/65 max-w-lg mx-auto leading-relaxed"
          >
            Técnicas modernas e produtos premium para um resultado que você vai amar. Todos os serviços incluem higienização completa e cuticagem.
          </motion.p>
        </div>
      </div>

      <section ref={sectionRef} className="py-20 md:py-24 bg-bg" aria-label="Lista de serviços">
        <div className="section-padding section-container flex flex-col gap-14">

          {/* Serviços Principais */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px flex-1 bg-secondary" />
              <p className="section-title whitespace-nowrap">Serviços</p>
              <div className="h-px flex-1 bg-secondary" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PRINCIPAIS.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  highlight={service.highlight}
                  delay={i * 0.1}
                  inView={inView}
                />
              ))}
            </div>
          </div>

          {/* Outros Serviços */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px flex-1 bg-secondary" />
              <p className="section-title whitespace-nowrap">Outros Serviços</p>
              <div className="h-px flex-1 bg-secondary" />
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {OUTROS.map((service, i) => (
                <ServiceCard
                  key={service.id}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  highlight={service.highlight}
                  delay={0.4 + i * 0.1}
                  inView={inView}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/30">
        <div className="section-padding section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { value: '3+', label: 'Anos de experiência' },
              { value: '500+', label: 'Clientes atendidas' },
              { value: '100%', label: 'Materiais premium' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="text-center py-8 px-6 bg-dark rounded-2xl shadow-soft"
              >
                <p className="font-playfair text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="font-lato text-sm text-secondary/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
