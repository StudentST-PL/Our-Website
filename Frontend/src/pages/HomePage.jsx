import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'
import PortfolioSection from '../components/sections/PortfolioSection'
import ProcessSection from '../components/sections/ProcessSection'
import PricingSection from '../components/sections/PricingSection'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <PricingSection />
      <ContactSection />
    </main>
  )
}