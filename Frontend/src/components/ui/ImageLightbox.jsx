/**
 * Powiększone zdjęcie z opisem. Natywny <dialog> sam pilnuje fokusu,
 * zamyka się klawiszem Escape i leży nad całą stroną.
 */
import { useEffect, useRef } from 'react'
import { useSwipe } from '../../hooks/useSwipe'
import GalleryArrow from './GalleryArrow'

export default function ImageLightbox({
  slide,
  isPhone,
  position,
  total,
  onPrev,
  onNext,
  onClose,
}) {
  const dialogRef = useRef(null)
  const swipe = useSwipe(onPrev, onNext)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Zamknięcie przez dialog oddaje fokus na zdjęcie, z którego przyszliśmy
  const close = () => dialogRef.current?.close()

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') onPrev()
    if (e.key === 'ArrowRight') onNext()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      aria-label={`${slide.title}, ${slide.tag}`}
      className={`fixed inset-0 m-auto w-full ${
        isPhone ? 'max-w-2xl' : 'max-w-5xl'
      } h-fit max-h-dvh overflow-y-auto bg-transparent p-3 sm:p-6 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm`}
    >
      <div className="relative bg-[#11151f] border border-gray-800 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.3)]">
        <div className="relative bg-[#0b0e14] flex justify-center" {...swipe}>
          <img
            key={slide.src}
            src={slide.src}
            alt={`${slide.title}, ${slide.tag}`}
            width={isPhone ? 780 : 1882}
            height={isPhone ? 1688 : 1216}
            className="gallery-fade block w-auto h-auto max-w-full max-h-[72dvh]"
          />
          <GalleryArrow direction="prev" onClick={onPrev} />
          <GalleryArrow direction="next" onClick={onNext} />
        </div>

        <div
          aria-live="polite"
          className="p-4 sm:p-6 border-t border-gray-800 text-left"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
            <h3 className="text-lg sm:text-xl font-bold">{slide.title}</h3>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-medium">
              {slide.tag}
            </span>
            <span className="ml-auto text-xs font-mono text-gray-400">
              {position} / {total}
            </span>
          </div>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            {slide.description}
          </p>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Zamknij powiększenie"
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#0b0e14]/85 border border-blue-400/60 text-white transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  )
}
