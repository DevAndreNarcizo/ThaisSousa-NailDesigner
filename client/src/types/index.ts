export interface Service {
  id: string
  icon: string
  title: string
  description: string
  price?: string
  highlight?: boolean
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: 'gel' | 'acrilico' | 'nailart' | 'manutencao'
  width: number
  height: number
}

export interface Testimonial {
  id: string
  name: string
  avatar: string
  rating: number
  text: string
  service: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

export type GalleryCategory = 'todos' | 'gel' | 'acrilico' | 'nailart' | 'manutencao'
