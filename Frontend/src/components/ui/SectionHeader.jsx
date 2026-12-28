export default function SectionHeader({
  eyebrow,
  title,
  description,
  className = 'mb-10 sm:mb-16',
}) {
  return (
    <div className={`max-w-2xl mx-auto text-center ${className}`}>
      {eyebrow && (
        <p className="text-blue-500 text-xs font-semibold uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}