import Button from './Button'

export default function PricingCard({ plan, onSelect }) {
  const cardClasses = plan.featured
    ? 'relative bg-[#11151f] border-2 border-blue-500 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:shadow-[0_0_20px_rgba(59,130,246,0.75),inset_0_0_12px_rgba(59,130,246,0.25)] transition-all duration-300'
    : 'bg-[#11151f] border border-gray-800/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.7),inset_0_0_12px_rgba(59,130,246,0.2)] transition-all duration-300'

  return (
    <div className={cardClasses}>
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Najpopularniejszy
        </span>
      )}

      <div>
        <div
          className={`flex flex-wrap items-center justify-between gap-2 ${
            plan.subtitle ? 'mb-1' : 'mb-4'
          }`}
        >
          <h3 className="text-lg font-bold text-white">{plan.name}</h3>
          {plan.badge && (
            <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 text-xs font-mono font-semibold uppercase">
              {plan.badge}
            </span>
          )}
        </div>

        {plan.subtitle && (
          <p className="text-xs text-gray-400 mb-3">{plan.subtitle}</p>
        )}

        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="text-3xl font-bold text-white">{plan.price}</span>
          <span className="text-xs text-gray-400">{plan.duration}</span>
        </div>

        <p className="text-sm xl:text-xs text-gray-400 mb-6">{plan.description}</p>

        <ul className="space-y-3 text-sm xl:text-xs text-gray-300 border-t border-gray-800/80 pt-5 mb-6">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-xs text-gray-400 leading-relaxed mb-4">
          {plan.hostingNote}
        </p>
        <div className="bg-[#0b0e14] border border-gray-800 rounded-lg p-3 mb-4">
          <p className="text-xs font-semibold text-white">{plan.cmsPrice}</p>
          <p className="text-xs text-gray-400">{plan.cmsDescription}</p>
        </div>
        <Button
          onClick={() => onSelect(plan.packageType)}
          className="sm:w-full text-sm xl:text-xs py-3"
        >
          Wybierz pakiet
        </Button>
      </div>
    </div>
  )
}