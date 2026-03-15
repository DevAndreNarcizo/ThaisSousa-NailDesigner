import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import axios from 'axios'
import { applyPhoneMask } from '../../hooks/usePhoneMask'
import type { ContactFormData } from '../../types'

const SERVICES = [
  'Alongamento Molde F1 / Fibra de Vidro',
  'Banho de Gel',
  'Blindagem',
  'Manutenção',
  'Esmaltação em Gel',
  'Esmaltação Normal',
]

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Partial<ContactFormData>>({})

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {}
    if (!form.name.trim()) newErrors.name = 'Nome é obrigatório'
    if (!form.email.trim()) {
      newErrors.email = 'E-mail é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'E-mail inválido'
    }
    if (!form.phone.trim()) newErrors.phone = 'Telefone é obrigatório'
    if (!form.service) newErrors.service = 'Selecione um serviço'
    if (!form.message.trim()) newErrors.message = 'Mensagem é obrigatória'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    const finalValue = name === 'phone' ? applyPhoneMask(value) : value
    setForm((prev) => ({ ...prev, [name]: finalValue }))
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    try {
      await axios.post('/api/contact', form)
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-5 py-12 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle size={32} className="text-green-500" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-playfair text-2xl font-semibold text-dark mb-2">
            Mensagem enviada!
          </h3>
          <p className="font-lato text-sm text-text-main/65 leading-relaxed">
            Obrigada pelo contato! Em breve entrarei em contato para confirmar seu agendamento.
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="btn-outline text-xs mt-2"
        >
          Enviar nova mensagem
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5" aria-label="Formulário de contato">
      {/* Row: Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrapper label="Nome completo" error={errors.name} required>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Seu nome"
            autoComplete="name"
            className={inputClass(!!errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            aria-invalid={!!errors.name}
          />
        </FieldWrapper>

        <FieldWrapper label="E-mail" error={errors.email} required>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="seu@email.com"
            autoComplete="email"
            className={inputClass(!!errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
          />
        </FieldWrapper>
      </div>

      {/* Row: Phone + Service */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldWrapper label="Telefone" error={errors.phone} required>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="(62) 99999-9999"
            autoComplete="tel"
            inputMode="numeric"
            className={inputClass(!!errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            aria-invalid={!!errors.phone}
          />
        </FieldWrapper>

        <FieldWrapper label="Serviço de interesse" error={errors.service} required>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputClass(!!errors.service)} text-${form.service ? 'text-main' : 'text-main/40'}`}
            aria-describedby={errors.service ? 'service-error' : undefined}
            aria-invalid={!!errors.service}
          >
            <option value="" disabled>Selecione um serviço</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </FieldWrapper>
      </div>

      {/* Message */}
      <FieldWrapper label="Mensagem" error={errors.message} required>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Conte-me um pouco sobre o que você deseja..."
          rows={4}
          className={`${inputClass(!!errors.message)} resize-none`}
          aria-describedby={errors.message ? 'message-error' : undefined}
          aria-invalid={!!errors.message}
        />
      </FieldWrapper>

      {/* Error state */}
      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <p className="font-lato text-sm">Erro ao enviar. Por favor, tente novamente ou entre em contato pelo WhatsApp.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary self-start mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        aria-label="Enviar mensagem"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Enviar Mensagem
          </>
        )}
      </button>
    </form>
  )
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 bg-white border rounded-xl font-lato text-sm text-text-main
    placeholder:text-text-main/35 transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
    ${hasError ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : 'border-secondary hover:border-primary/40'}`
}

interface FieldWrapperProps {
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}

function FieldWrapper({ label, error, required, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-lato text-xs font-medium text-dark/70 tracking-wide">
        {label}
        {required && <span className="text-primary ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="font-lato text-xs text-red-500 flex items-center gap-1" role="alert">
          <AlertCircle size={12} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
