import HeroSection from '../components/sections/HeroSection'
import TechStackBar from '../components/sections/TechStackBar'
import WorkShowcaseSection from '../components/sections/WorkShowcaseSection'
import ProcessSection from '../components/sections/ProcessSection'
import PricingSection from '../components/sections/PricingSection'
import ContactSection from '../components/sections/ContactSection'
import { useContactForm } from '../hooks/useContactForm'

export default function HomePage({ onNavigate }) {
  // Stan formularza jest tutaj, żeby cennik mógł zaznaczyć w nim wybrany pakiet
  const contactForm = useContactForm()

  const handleSelectPackage = (packageType) => {
    contactForm.selectPackage(packageType)
    onNavigate(null, '/kontakt', 'formularz')
  }

  return (
    <main>
      <HeroSection onNavigate={onNavigate} />
      <TechStackBar />
      <WorkShowcaseSection />
      <ProcessSection />
      <PricingSection onSelectPackage={handleSelectPackage} />
      <ContactSection contactForm={contactForm} />
    </main>
  )
}