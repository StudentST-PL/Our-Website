import { useState } from 'react'
import SectionHeader from '../ui/SectionHeader'
import FeaturedProjectCard from '../ui/FeaturedProjectCard'
import { techStack, servicePillars } from '../../data/services'
import { projects } from '../../data/projects'

const TECH_INFO = {
  JavaScript: {
    version: 'ES2023+ (Modern JS)',
    badge: 'Logika i interaktywność',
    accentColor: 'text-yellow-400',
    borderColor: 'border-yellow-500/30',
    description:
      'Fundament nowoczesnych aplikacji webowych. Odpowiada za płynną interakcję na stronie, walidację formularzy w czasie rzeczywistym, komunikację z serwerem (API) oraz dynamiczne animacje bez przeładowywania widoku.',
    highlights: [
      'Czysty, nowoczesny standard ES2023+ zapewniający wysoką wydajność',
      'Bezpieczna obsługa formularzy i walidacji po stronie przeglądarki oraz serwera (Node.js)',
      'Pełna kompatybilność ze wszystkimi nowoczesnymi przeglądarkami',
    ],
  },
  React: {
    version: 'React 18 / 19 + Vite',
    badge: 'Architektura interfejsu',
    accentColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/30',
    description:
      'Biblioteka stworzona przez Meta, na której opierają się największe platformy internetowe. Pozwala nam budować strony jako zestaw szybkich, niezależnych komponentów, co gwarantuje błyskawiczne działanie i łatwą rozbudowę w przyszłości.',
    highlights: [
      'Błyskawiczne ładowanie i płynne przejścia między sekcjami (SPA / Vite)',
      'Modułowa budowa ułatwiająca późniejsze dodawanie nowych podstron i funkcji',
      'Wysoka stabilność i wsparcie najpopularniejszego ekosystemu frontendowego',
    ],
  },
  Tailwind: {
    version: 'Tailwind CSS v4',
    badge: 'Design i responsywność',
    accentColor: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    description:
      'Nowoczesny framework CSS typu utility-first, dzięki któremu projektujemy w 100% unikalne interfejsy bez ciężkich, gotowych szablonów. Pozwala precyzyjnie dopracować każdy detal wizualny, animacje oraz idealne dopasowanie do ekranów telefonów.',
    highlights: [
      'Perfekcyjna responsywność (RWD) na smartfonach, tabletach i monitorach 4K',
      'Minimalny rozmiar plików stylów przekładający się na świetne wyniki Google PageSpeed',
      'Spójny system kolorów, typografii i efektów wizualnych w całym projekcie',
    ],
  },
}

function PillarIcon({ type }) {
  if (type === 'design') {
    return (
      <svg
        className="w-4 h-4 text-blue-400 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 2h6m-3-3v6"
        />
      </svg>
    )
  }

  if (type === 'code') {
    return (
      <svg
        className="w-4 h-4 text-blue-400 shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    )
  }

  return (
    <svg
      className="w-4 h-4 text-blue-400 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
      />
    </svg>
  )
}

export default function WorkShowcaseSection() {
  const [selectedTech, setSelectedTech] = useState(null)

  const featuredProject =
    projects.find((project) => project.featured) || projects[0]

  const stepOffsets = ['lg:mr-10', 'lg:ml-10', 'lg:mr-10']
  const activeDetails = selectedTech ? TECH_INFO[selectedTech] : null

  return (
    <>
      {/* Interaktywny pasek technologii */}
      <div className="bg-[#0e121a] border-y border-gray-800/60">
        <nav aria-label="Technologie" className="py-6 px-6">
          <div className="max-w-5xl mx-auto flex flex-wrap justify-center items-center gap-10 sm:gap-24 md:gap-40 text-gray-400 text-lg sm:text-xl font-medium">
            {techStack.map((tech) => {
              const isActive = selectedTech === tech
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() =>
                    setSelectedTech((prev) => (prev === tech ? null : tech))
                  }
                  aria-expanded={isActive}
                  className={`relative flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'hover:text-white'
                  }`}
                >
                  <span>{tech}</span>
                  <span
                    className={`text-xs transition-transform duration-200 ${
                      isActive
                        ? `rotate-180 ${TECH_INFO[tech]?.accentColor || 'text-blue-400'}`
                        : 'text-gray-600'
                    }`}
                  >
                    ▼
                  </span>

                  {isActive && (
                    <span className="absolute -bottom-2.5 left-0 right-0 h-[2px] rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  )}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Rozwijana karta z wersjami i informacjami */}
        {activeDetails && (
          <div className="border-t border-gray-800/60 bg-[#0b0e14] py-8 px-6">
            <div
              className={`max-w-3xl mx-auto rounded-2xl bg-[#11151f] border ${activeDetails.borderColor} p-6 sm:p-8`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-800">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-white">
                    {selectedTech}
                  </h3>
                  <span className="rounded-full bg-white/[0.04] border border-gray-700 px-3 py-1 text-xs font-mono text-blue-400">
                    {activeDetails.version}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`text-xs font-medium ${activeDetails.accentColor}`}
                  >
                    {activeDetails.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedTech(null)}
                    aria-label="Zamknij opis technologii"
                    className="rounded-lg px-2 py-1 text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-5">
                {activeDetails.description}
              </p>

              <ul className="space-y-2 text-sm text-gray-400">
                {activeDetails.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-blue-500 mt-0.5">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Połączona sekcja: Co robimy & Portfolio */}
      <section id="oferta" className="bg-[#0b0e14] text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="CO ROBIMY & PORTFOLIO"
            title="Proste zasady, dopracowany efekt"
            description="Od czystego kodu po gotową witrynę — zobacz, jak pracujemy i co tworzymy."
          />

          {/* Główna siatka Bento */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEWA KOLUMNA */}
            <div className="lg:col-span-4 flex flex-col gap-10">
              {servicePillars.map((pillar, index) => (
                <div
                  key={pillar.id}
                  className={`relative ${stepOffsets[index] || ''}`}
                >
                  <div className="bg-[#11151f] border border-gray-800/80 rounded-xl p-5 text-left hover:border-blue-500/60 hover:shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <p className="text-[11px] font-mono text-blue-500 uppercase tracking-wider">
                        {pillar.step}
                      </p>
                      <div className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                        <PillarIcon type={pillar.icon} />
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Łącznik 1 -> 2 */}
                  {index === 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-1/2 -bottom-10 -right-6 w-6 pointer-events-none"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        fill="none"
                        className="w-full h-full"
                      >
                        <path
                          d="M 0 2 H 96 V 100"
                          stroke="rgba(59, 130, 246, 0.55)"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                      <span className="absolute top-[2%] -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.95)]" />
                      <span className="absolute bottom-0 right-[4%] translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.95)]" />
                    </div>
                  )}

                  {/* Łącznik 2 -> 3 */}
                  {index === 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-1/2 -bottom-10 -left-6 w-6 pointer-events-none"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        fill="none"
                        className="w-full h-full"
                      >
                        <path
                          d="M 100 2 H 4 V 100"
                          stroke="rgba(59, 130, 246, 0.55)"
                          strokeWidth="1.5"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                      <span className="absolute top-[2%] -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.95)]" />
                      <span className="absolute bottom-0 left-[4%] -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.95)]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* PRAWA KOLUMNA: Karta wyróżnionego projektu */}
            <div className="lg:col-span-8">
              <FeaturedProjectCard project={featuredProject} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}