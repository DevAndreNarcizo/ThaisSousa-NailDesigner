import Hero from '../../components/Hero/Hero'
import About from '../../components/About/About'
import ServicesPreview from './ServicesPreview'
import GalleryPreview from './GalleryPreview'
import Testimonials from '../../components/Testimonials/Testimonials'
import ContactCTA from './ContactCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesPreview />
      <GalleryPreview />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
