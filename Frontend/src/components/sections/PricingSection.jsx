import { pricingPlans } from '../../data/pricingPlans'
import PricingCard from '../ui/PricingCard'
import SectionHeader from '../ui/SectionHeader'

export default function PricingSection({ onSelectPackage }) {
  return (
    <section id="pakiety" className="bg-[#0b0e14] text-white py-1 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Cennik"
          title={
            <>
              Wybierz pakiet dopasowany{' '}
              <span className="block">
                do&nbsp;<span className="text-blue-400">Twoich</span> potrzeb
              </span>
            </>
          }
          description="Transparentne ceny, profesjonalne wykonanie i brak ukrytych kosztów."
        />

        {/* SIATKA 4 PAKIETÓW CENOWYCH */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              onSelect={onSelectPackage}
            />
          ))}
        </div>

        {/* DOLNY PASEK INFORMACYJNY POD CENNIKIEM */}
        <div className="mt-10 bg-[#11151f] border border-gray-800/80 rounded-xl py-4 px-4 sm:px-6 text-center">
          <p className="text-xs text-gray-400">
            Wszystkie pakiety obejmują darmowe wsparcie techniczne na start oraz optymalizację szybkości ładowania.
          </p>
        </div>
      </div>
    </section>
  )
}