import { motion } from 'framer-motion'
import { Award, Heart, Sparkles } from 'lucide-react'
import { useInView } from '../../hooks/useInView'

const ABOUT_IMAGE = '/assets/thais-profile.png'

const differentials = [
  {
    icon: Sparkles,
    title: 'Produtos Premium',
    description: 'Trabalho apenas com marcas certificadas de alta qualidade para garantir durabilidade e segurança.',
  },
  {
    icon: Heart,
    title: 'Atendimento Personalizado',
    description: 'Cada cliente é única. Criamos designs exclusivos que refletem sua personalidade e estilo.',
  },
  {
    icon: Award,
    title: 'Higiene Rigorosa',
    description: 'Materiais esterilizados e ambiente impecável para o seu total conforto e segurança.',
  },
]

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  const [sectionRef, inView] = useInView<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="py-24 md:py-32 bg-secondary/30"
      aria-label="Sobre Thais Sousa"
    >
      <div className="section-padding section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft-lg">
              <img
                src={ABOUT_IMAGE}
                alt="Thais Sousa, Nail Designer"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 200 }}
              className="absolute -bottom-5 -right-5 md:-bottom-6 md:-right-6 bg-dark rounded-2xl px-5 py-4 shadow-soft-lg border border-white/10"
            >
              <p className="font-playfair text-3xl font-bold text-primary leading-none">3+</p>
              <p className="font-lato text-xs text-secondary/60 mt-1 whitespace-nowrap">Anos de experiência</p>
            </motion.div>
            {/* Decorative square */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary/20 rounded-xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={{ ...stagger, hidden: {}, visible: stagger.visible }}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6"
          >
            <motion.p variants={fadeRight} className="section-title">
              Sobre mim
            </motion.p>

            <motion.h2 variants={fadeRight} className="heading-lg text-balance">
              Arte nas mãos,{' '}
              <span className="text-primary">paixão em cada detalhe</span>
            </motion.h2>

            <motion.div variants={fadeRight} className="flex flex-col gap-4 font-lato text-text-main/75 leading-relaxed">
              <p>
                Sou Nail Designer, especialista em embelezamento das unhas, apaixonada por
                realçar a beleza e a feminilidade de cada cliente. Trabalho com técnicas modernas
                e personalizadas, garantindo um acabamento impecável, duradouro e cheio de estilo.
              </p>
              <p>
                No meu catálogo, você encontrará serviços feitos com muito cuidado, precisão e
                carinho — pensados para valorizar cada detalhe das suas mãos. Minha missão é
                elevar sua autoestima e fazer com que você se sinta confiante e poderosa todos
                os dias.
              </p>
              <p className="font-playfair italic text-primary text-base">
                Suas unhas merecem brilhar!
              </p>
            </motion.div>

            {/* Differentials */}
            <motion.div
              variants={stagger}
              className="grid grid-cols-1 gap-4 mt-2"
            >
              {differentials.map((item) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="flex gap-4 items-start p-4 bg-dark rounded-xl shadow-soft hover:shadow-soft-lg transition-shadow duration-300 border border-white/5"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-playfair text-sm font-semibold text-white mb-1">
                        {item.title}
                      </p>
                      <p className="font-lato text-xs text-secondary/60 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
