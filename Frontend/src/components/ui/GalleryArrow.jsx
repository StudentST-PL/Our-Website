/** Okrągła strzałka galerii, czytelna na jasnych i ciemnych zdjęciach. */
export default function GalleryArrow({ direction, onClick }) {
  const isPrev = direction === 'prev'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? 'Poprzednie zdjęcie' : 'Następne zdjęcie'}
      className={`absolute top-1/2 -translate-y-1/2 z-10 ${
        isPrev ? 'left-2 sm:left-4' : 'right-2 sm:right-4'
      } flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0b0e14]/85 text-white border border-blue-400/60 shadow-[0_0_16px_rgba(59,130,246,0.45)] backdrop-blur-sm transition-all duration-300 hover:bg-blue-500 hover:border-blue-300 hover:shadow-[0_0_24px_rgba(59,130,246,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 cursor-pointer`}
    >
      <svg
        className="w-5 h-5 sm:w-6 sm:h-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={isPrev ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}
