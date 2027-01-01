import { useState } from 'react'
import { Send, AlertCircle } from 'lucide-react'
import { applyPhoneMask } from '../../hooks/usePhoneMask'
import type { ContactFormData } from '../../types'

const WHATSAPP_NUMBER = '5562994076948'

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

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const text = `Olá Thais! Vim pelo site e gostaria de agendar um horário. 😊\n\n*Nome:* ${form.name}\n*E-mail:* ${form.email}\n*Telefone:* ${form.phone}\n*Serviço:* ${form.service}\n*Mensagem:* ${form.message}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
    setForm(INITIAL_FORM)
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

      <button
        type="submit"
        className="btn-primary self-start mt-1"
        aria-label="Enviar mensagem pelo WhatsApp"
      >
        <>
          <Send size={16} aria-hidden="true" />
          Enviar pelo WhatsApp
        </>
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
