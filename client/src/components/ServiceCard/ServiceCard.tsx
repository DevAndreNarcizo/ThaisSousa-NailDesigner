import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  highlight?: boolean
  delay?: number
  inView: boolean
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  highlight = false,
  delay = 0,
  inView,
}: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col gap-4 p-7 rounded-2xl transition-all duration-300 cursor-default
        ${highlight
          ? 'bg-gradient-comp text-white shadow-soft-lg'
          : 'bg-dark shadow-soft hover:shadow-soft-lg hover:-translate-y-1'
        }`}
    >
      {highlight && (
        <div className="absolute top-4 right-4">
          <span className="font-lato text-[10px] tracking-widest uppercase bg-white/20 text-white px-2.5 py-1 rounded-full">
            Popular
          </span>
        </div>
      )}

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300
          ${highlight ? 'bg-white/20' : 'bg-primary/20 group-hover:bg-primary/30'}`}
      >
        <Icon
          size={22}
          className="text-primary"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col gap-2 flex-1">
        <h3 className="font-playfair text-lg font-semibold leading-snug text-white">
          {title}
        </h3>
        <p className="font-lato text-sm leading-relaxed text-secondary/60">
          {description}
        </p>
      </div>

    </motion.article>
  )
}
