/**
 * Slideshow zrzutów projektu. Kliknięcie w zdjęcie otwiera powiększenie z opisem.
 * isPhone pokazuje pionowe zrzuty w ramce telefonu, ze strzałkami po bokach.
 */
import { useEffect, useState } from 'react'
import { useSwipe } from '../../hooks/useSwipe'
import GalleryArrow from './GalleryArrow'
import ImageLightbox from './ImageLightbox'

export default function ProjectGallery({ slides, isPhone = false }) {
  const [index, setIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const total = slides.length
  const slide = slides[index]
  const showPrev = () => setIndex((current) => (current - 1 + total) % total)
  const showNext = () => setIndex((current) => (current + 1) % total)
  const swipe = useSwipe(showPrev, showNext)

  // Sąsiednie zdjęcia wczytujemy wcześniej, żeby zmiana slajdu nie migała
  useEffect(() => {
    for (const offset of [1, -1]) {
      new Image().src = slides[(index + offset + total) % total].src
    }
  }, [index, slides, total])

  return (
    <div className={`w-full ${isPhone ? 'max-w-md mx-auto' : ''}`}>
      <div
        className={`relative ${
          isPhone
            ? ''
            : 'rounded-xl overflow-hidden border border-gray-800 shadow-2xl bg-[#0b0e14]'
        }`}
        {...swipe}
      >
        <button
          type="button"
          onClick={() => setIsZoomed(true)}
          aria-label={`Powiększ zdjęcie: ${slide.title}, ${slide.tag}`}
          className={`block cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
            isPhone
              ? 'w-[200px] sm:w-[260px] mx-auto rounded-[30px] sm:rounded-[38px] border-[6px] sm:border-8 border-gray-800 bg-[#0b0e14] shadow-2xl overflow-hidden'
              : 'w-full focus-visible:ring-inset'
          }`}
        >
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            width={isPhone ? 780 : 1882}
            height={isPhone ? 1688 : 1216}
            className="gallery-fade block w-full h-auto"
          />
        </button>
        <GalleryArrow direction="prev" onClick={showPrev} />
        <GalleryArrow direction="next" onClick={showNext} />
      </div>

      <div className="flex items-center justify-between gap-3 mt-3 text-left">
        <p className="text-sm font-semibold text-white">
          {slide.title}
          <span className="ml-2 text-xs font-medium text-blue-400">
            {slide.tag}
          </span>
        </p>
        <p className="text-xs font-mono text-gray-400 shrink-0">
          {index + 1} / {total}
        </p>
      </div>

      <div aria-hidden="true" className="flex gap-1 mt-2.5">
        {slides.map((item, i) => (
          <span
            key={item.src}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i === index
                ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]'
                : 'bg-gray-800'
            }`}
          />
        ))}
      </div>

      {isZoomed && (
        <ImageLightbox
          slide={slide}
          isPhone={isPhone}
          position={index + 1}
          total={total}
          onPrev={showPrev}
          onNext={showNext}
          onClose={() => setIsZoomed(false)}
        />
      )}
    </div>
  )
}
