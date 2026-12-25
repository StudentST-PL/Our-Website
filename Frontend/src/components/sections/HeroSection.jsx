import { useState } from 'react'
import { projects } from '../../data/projects'
import Button from '../ui/Button'

export default function HeroSection() {
  const [activeProject, setActiveProject] = useState(projects[0])
  const [viewMode, setViewMode] = useState('laptop')

  return (
    <section
      id="hero"
      className="min-h-screen bg-[#0b0e14] text-white pt-14 sm:pt-30 pb-12 sm:pb-16 px-4 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
        <h1 className="text-white text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 sm:mb-6">
          Projektujemy i wdrażamy
          <span className= "block text-blue-400">strony nowej generacji</span>
        </h1>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-6 sm:mb-8">
          Dwóch twórców, jeden wspólny cel. Budujemy szybkie, nowoczesne strony internetowe, które pomagają rozwijać Twój biznes.
        </p>
        <Button>Rozpocznij projekt</Button>
      </div>

      <div className="max-w-6xl mx-auto bg-[#12161f] border border-gray-800 rounded-2xl shadow-blue-950/20 overflow-hidden">
        {/* GÓRNA BELKA PRZEGLĄDARKI */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-3 bg-[#161b26] border-b border-gray-800">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80"></span>
          </div>

          <div className="order-3 sm:order-2 w-full sm:w-auto sm:max-w-xs md:max-w-md bg-[#0b0e14] border border-gray-800 text-gray-300 text-xs sm:text-sm px-4 sm:px-6 py-1.5 rounded-md font-mono text-center truncate">
            {activeProject.domain || 'Wkrótce online'}
          </div>

          <div className="order-2 sm:order-3 flex items-center gap-1 bg-[#0b0e14] p-1 rounded-lg border border-gray-800">
            <button
              onClick={() => setViewMode('laptop')}
              className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                viewMode === 'laptop'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Laptop
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* TREŚĆ OKNA */}
        <div className="grid grid-cols-1 md:grid-cols-4 min-h-[380px] sm:min-h-[450px]">
          {/* LEWY PANEL */}
          <div className="md:col-span-1 bg-[#0f131a] border-b md:border-b-0 md:border-r border-gray-800 p-3 sm:p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 md:mb-4">
              Nasze Realizacje
            </p>
            <div className="flex md:block overflow-x-auto md:overflow-visible gap-2 md:space-y-2 pb-1 md:pb-0">
              {projects.map((project) => {
                const isActive = activeProject.id === project.id
                return (
                  <button
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    className={`shrink-0 md:shrink w-auto md:w-full text-left px-3 py-2 sm:py-2.5 rounded-lg border text-xs sm:text-sm transition cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-blue-500/10 border-blue-500/50 text-white'
                        : 'bg-[#12161f] border-gray-800/80 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                    }`}
                  >
                    <span className="truncate max-w-[200px] md:max-w-none">
                      <span className="font-mono text-gray-500 mr-1.5">{project.id}.</span>
                      {project.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* PRAWA KOLUMNA */}
          <div className="md:col-span-3 bg-[#0b0e14] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
            {!activeProject.desktopImage ? (
              <div className="text-center text-gray-500 py-12">
                <p className="text-sm font-medium text-gray-400 mb-1">
                  Podgląd dla „{activeProject.name}” pojawi się wkrótce.
                </p>
              </div>
            ) : viewMode === 'laptop' ? (
              <div className="w-full h-full rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
                <img
                  src={activeProject.desktopImage}
                  alt={activeProject.name}
                  className="w-full h-auto object-cover object-top"
                />
              </div>
            ) : (
              <div className="relative w-[245px] sm:w-[275px] h-[500px] sm:h-[560px] bg-white rounded-[38px] sm:rounded-[44px] border-[6px] sm:border-[8px] border-gray-800 shadow-2xl overflow-hidden flex flex-col">
                <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-4 sm:h-5 bg-black rounded-full z-10"></div>
                <img
                  src={activeProject.mobileImage || activeProject.desktopImage}
                  alt={`${activeProject.name} - wersja mobilna`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}