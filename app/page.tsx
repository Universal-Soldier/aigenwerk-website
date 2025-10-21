import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import AIBasicsSection from '@/components/AIBasicsSection'
import ROIExamplesSection from '@/components/ROIExamplesSection'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AIBasicsSection />
        <ROIExamplesSection />
        <ContactForm />
      </main>
      <Chatbot />
      <Footer />
    </>
  )
}
