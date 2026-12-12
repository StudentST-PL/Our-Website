import Button from './Button'

export default function ProjectCard({ project, onStartProject }) {
  if (!project) return null

  return (
    <article className="bg-[#11151f] border border-gray-800/80 rounded-2xl p-6 sm:p-8 text-left hover:border-blue-500/60 hover:shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-colors flex flex-col justify-between h-full">
      <div>
        {/* Odznaka wyróżnionego projektu */}
        {project.badge && (
          <span className="inline-block bg-blue-500 text-white text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 shadow-[0_0_20px_rgba(59,130,246,0.45)]">
            {project.badge}
          </span>
        )}

        {/* Tytuł, podtytuł i opis realizacji */}
        <h3 className="text-xl sm:text-2xl font-extrabold text-white uppercase tracking-wide mb-2">
          {project.name}
        </h3>

        {project.subtitle && (
          <p className="text-sm sm:text-base font-semibold text-gray-200 mb-3">
            {project.subtitle}
          </p>
        )}

        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Podgląd strony w ramce przeglądarki + kafelki metryk */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch mb-6">
          {/* Mockup okna przeglądarki */}
          <div className="xl:col-span-7 bg-[#0b0e14] border border-gray-800/80 rounded-xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-3 py-2 bg-[#161b26] border-b border-gray-800/80">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              {project.domain && (
                <a
                  href={project.domain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-gray-400 hover:text-blue-400 transition-colors truncate max-w-[180px]"
                >
                  {project.domain.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              )}
            </div>

            <div className="relative flex-1 min-h-[190px] bg-[#0e121a] overflow-hidden">
              <img
                src={project.desktopImage}
                alt={`Podgląd realizacji ${project.name}`}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Kafelki wyników obok podglądu */}
          <div className="xl:col-span-5 flex flex-col justify-between gap-3">
            {project.metrics?.map((metric) => (
              <div
                key={metric.title}
                className="bg-[#0b0e14] border border-gray-800/80 rounded-xl p-3.5 hover:border-blue-500/60 hover:shadow-[0_0_10px_rgba(59,130,246,0.8)]  transition-all"
              >
                <p className="text-sm font-bold text-white mb-0.5">
                  {metric.title}
                </p>
                <p className="text-[11px] text-gray-400 leading-snug">
                  {metric.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dolne tagi technologiczne + przycisk CTA */}
      <div>
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#161b26] border border-gray-800 text-gray-400 text-xs font-mono px-3 py-1.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}