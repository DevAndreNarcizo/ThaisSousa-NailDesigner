import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Galeria', href: '/galeria' },
  { label: 'Contato', href: '/contato' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleCTA = () => {
    setMenuOpen(false)
    if (location.pathname !== '/contato') {
      navigate('/contato')
    }
    setTimeout(() => {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-dark/95 bg-blur shadow-soft"
    >
      <div className="section-padding section-container">
        <nav className="flex items-center justify-between h-18 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-none group" aria-label="Thais Sousa Nail Designer — Início">
            <span className="font-playfair text-xl md:text-2xl font-semibold text-white tracking-tight group-hover:text-primary transition-colors duration-300">
              Thais Sousa
            </span>
            <span className="font-cormorant text-xs tracking-[0.2em] uppercase text-primary mt-0.5">
              Nail Designer
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={`relative font-lato text-sm font-medium tracking-wide transition-colors duration-200
                      after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-primary
                      after:origin-left after:transition-transform after:duration-300
                      ${isActive
                        ? 'text-primary after:scale-x-100'
                        : 'text-white hover:text-primary after:scale-x-0 hover:after:scale-x-100'
                      }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex">
            <button onClick={handleCTA} className="btn-primary text-xs py-3 px-6">
              Agendar Agora
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-white hover:text-primary transition-colors"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-bg/95 bg-blur border-t border-secondary overflow-hidden"
          >
            <div className="section-padding py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.href
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block py-3 font-lato text-base font-medium border-b border-secondary/60 transition-colors duration-200 ${
                        isActive ? 'text-primary' : 'text-text-main hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.3 }}
                className="mt-4"
              >
                <button onClick={handleCTA} className="btn-primary w-full text-xs">
                  Agendar Agora
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
