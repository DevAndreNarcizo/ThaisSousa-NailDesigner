import { motion } from 'framer-motion'
import { Instagram, MapPin, Clock, Phone } from 'lucide-react'
import ContactForm from '../../components/ContactForm/ContactForm'

const WHATSAPP_NUMBER = '5562994076948'
const INSTAGRAM_URL = 'https://www.instagram.com/sousathais_nail/'

const contactInfo = [
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '(62) 99407-6948',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@sousathais_nail',
    href: INSTAGRAM_URL,
  },
  {
    icon: MapPin,
    label: 'Localização',
    value: 'Av. Parque Atheneu Qd.07 Lt.23, Unid. 301 Sala 3 — Goiânia, GO',
    href: 'https://maps.app.goo.gl/Mi8xaQy6F533sAxa7',
  },
  {
    icon: Clock,
    label: 'Horário',
    value: 'Seg–Sáb · 09h às 19h',
    href: null,
  },
]

export default function Contact() {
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
            Entre em contato
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg mb-4"
          >
            Vamos criar algo{' '}
            <span className="text-primary">incrível juntas?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-lato text-sm text-text-main/65 max-w-lg mx-auto leading-relaxed"
          >
            Envie uma mensagem pelo formulário ou entre em contato pelo WhatsApp. Adoro conversar com minhas clientes!
          </motion.p>
        </div>
      </div>

      {/* Contact Content */}
      <section id="contato" className="py-20 md:py-24 bg-bg" aria-label="Formulário de contato e informações">
        <div className="section-padding section-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              <div>
                <h2 className="heading-md mb-4">Informações de contato</h2>
                <p className="font-lato text-sm text-text-main/65 leading-relaxed">
                  Prefere agendar pelo WhatsApp? Clique no botão flutuante ou nos links abaixo. Responderei o mais breve possível!
                </p>
              </div>

              <ul className="flex flex-col gap-5" role="list">
                {contactInfo.map((item) => {
                  const Icon = item.icon
                  const content = (
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-lato text-xs text-text-main/50 mb-0.5">{item.label}</p>
                        <p className="font-lato text-sm font-medium text-dark">{item.value}</p>
                      </div>
                    </div>
                  )

                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group hover:text-primary transition-colors"
                          aria-label={`${item.label}: ${item.value}`}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  )
                })}
              </ul>

              {/* Map CTA */}
              <a
                href="https://maps.app.goo.gl/Mi8xaQy6F533sAxa7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/15 hover:border-primary/30 transition-colors duration-300 group"
                aria-label="Ver localização no Google Maps"
              >
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-playfair text-sm font-semibold text-dark mb-1 group-hover:text-primary transition-colors">
                    Como chegar
                  </p>
                  <p className="font-lato text-xs text-text-main/65 leading-relaxed">
                    Avenida Parque Atheneu Qd.07 Lt.23<br />
                    Unidade 301 Sala 3<br />
                    Goiânia — GO, 74893-020
                  </p>
                  <p className="font-lato text-xs text-primary mt-2 font-medium">
                    Ver no Google Maps →
                  </p>
                </div>
              </a>

              {/* Instagram CTA */}
              <div className="p-5 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/15">
                <div className="flex items-center gap-2 mb-2">
                  <Instagram size={16} className="text-primary" aria-hidden="true" />
                  <p className="font-playfair text-sm font-semibold text-dark">Siga no Instagram</p>
                </div>
                <p className="font-lato text-xs text-text-main/60 mb-3 leading-relaxed">
                  Acompanhe meus trabalhos mais recentes e fique por dentro das novidades!
                </p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-xs py-2 px-4"
                  aria-label="Seguir @sousathais_nail no Instagram"
                >
                  @sousathais_nail
                </a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-3 bg-dark rounded-2xl shadow-soft p-7 md:p-9"
            >
              <h2 className="font-playfair text-xl font-semibold text-white mb-6">
                Enviar mensagem
              </h2>
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
