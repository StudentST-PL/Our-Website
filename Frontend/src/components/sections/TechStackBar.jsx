/**
- Interaktywny pasek technologii (JavaScript, React, Tailwind).
- Kliknięcie w dowolną pozycję rozwija poniżej kartę ze szczegółami wersji i opisem.
 */
import { useState } from 'react'
import { TECH_STACK } from '../../data/techStack'

export default function TechStackBar() {
  const [selectedId, setSelectedId] = useState(null)

  const activeTech = TECH_STACK.find((item) => item.id === selectedId)

  const handleToggle = (id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <section aria-label="Technologie" className="bg-[#0e121a] border-y border-gray-800/60">
      <section id="realizacje" className="bg-[#0b0e14] text-white py-1 px-6"></section>
      {/* Pasek z przyciskami */}
      <nav className="relative overflow-hidden py-4 sm:py-7 px-4 sm:px-6">
        {/* Jeden płynny niebieski pasek krążący dookoła całego stackbara */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <rect
            x="2"
            y="2"
            width="calc(100% - 4px)"
            height="calc(100% - 4px)"
            rx="2"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.80"
            pathLength="100"
            strokeDasharray="12 88"
            strokeLinecap="round"
            className="animate-rect-orbit drop-shadow-[0_0_8px_rgba(59,130,246,0.9)]"
          />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-3 justify-items-center sm:flex sm:justify-center sm:items-center gap-2 sm:gap-24 md:gap-40 text-gray-400 text-sm sm:text-xl font-medium">
          {TECH_STACK.map((tech) => {
            const isActive = selectedId === tech.id
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => handleToggle(tech.id)}
                aria-expanded={isActive}
                className={`relative flex items-center gap-1.5 sm:gap-2 min-h-11 lg:pointer-fine:min-h-0 transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                <span>{tech.name}</span>
                <span
                  className={`text-xs transition-transform duration-200 ${
                    isActive ? `rotate-180 ${tech.accentColor}` : 'text-gray-400'
                  }`}
                >
                  ▼
                </span>

                {isActive && (
                  <span className="absolute -bottom-1 lg:-bottom-2.5 left-0 right-0 h-[2px] rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Rozwijany opis po kliknięciu */}
      {activeTech && (
        <div className="border-t border-gray-800/60 bg-[#0b0e14] py-6 sm:py-8 px-4 sm:px-6">
          <div
            className={`max-w-3xl mx-auto rounded-2xl bg-[#11151f] border ${activeTech.borderColor} p-5 sm:p-8`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-800">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-bold text-white">{activeTech.name}</h3>
                <span className="rounded-full bg-white/[0.04] border border-gray-700 px-3 py-1 text-xs font-mono text-blue-400">
                  {activeTech.version}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className={`text-xs font-medium ${activeTech.accentColor}`}>
                  {activeTech.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Zamknij opis technologii"
                  className="rounded-lg min-w-11 min-h-11 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-5">
              {activeTech.description}
            </p>

            <ul className="space-y-2 text-sm text-gray-400">
              {activeTech.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="text-blue-500 mt-0.5">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}