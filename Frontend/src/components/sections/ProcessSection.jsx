import { processSteps } from '../../data/processSteps'
import SectionHeader from '../ui/SectionHeader'

export default function ProcessSection() {
  return (
    <section
      id="jak-dzialamy"
      className="bg-[#0b0e14] text-white py-16 sm:py-24 px-4 sm:px-6 border-t border-gray-800/60"
    >
      <section id="wspolpraca" className="bg-[#0b0e14] text-white py-1 px-6"></section>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Współpraca"
          title={
            <>
              Od pomysłu do wdrożenia -{' '}
              <span className="block text-blue-400">jak współpracujemy</span>
            </>
          }
          description="Przeprowadzimy Cię przez każdy etap krok po kroku: od pierwszej rozmowy i dopasowania projektu, aż po uruchomienie gotowej strony."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="group relative overflow-hidden bg-[#12161f] hover:bg-[#161b26] border border-gray-800/90 hover:border-blue-500/60 rounded-2xl p-5 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(59,130,246,0.18)]"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-blue-500 group-hover:text-blue-400 transition-colors duration-300 mb-3 sm:mb-4">
                {step.number}
              </span>
              <h3 className="text-white group-hover:text-blue-100 text-lg sm:text-xl font-bold transition-colors duration-300 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}