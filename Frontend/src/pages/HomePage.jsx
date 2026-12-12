import HeroSection from '../components/sections/HeroSection'
import TechStackBar from '../components/sections/TechStackBar'
import WorkShowcaseSection from '../components/sections/WorkShowcaseSection'
import ProcessSection from '../components/sections/ProcessSection'
import PricingSection from '../components/sections/PricingSection'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TechStackBar />
      <WorkShowcaseSection />
      <ProcessSection />
      <PricingSection />
      <ContactSection />
    </main>
  )
}