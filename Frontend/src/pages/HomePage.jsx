import HeroSection from '../components/sections/HeroSection'
import TechStackBar from '../components/sections/TechStackBar'
import ProcessSection from '../components/sections/ProcessSection'
import PricingSection from '../components/sections/PricingSection'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TechStackBar />
      <ProcessSection />
      <PricingSection />
      <ContactSection />
    </main>
  )
}