/**
 * Przewija stronę do sekcji o podanym id, z uwzględnieniem wysokości górnego
 * Navbara, żeby menu nie zasłaniało nagłówka.
 */
const NAVBAR_OFFSET = 80
const DURATION = 700 // czas zjazdu w milisekundach (0.7s)

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

let cancelCurrentScroll = null

export function scrollToSection(sectionId, { smooth = true } = {}) {
  const element = document.getElementById(sectionId)
  if (!element) return

  cancelCurrentScroll?.()

  // "instant" wyłącza scroll-behavior: smooth z CSS, który opóźniałby każdą klatkę animacji
  const scrollTo = (top) => window.scrollTo({ top, behavior: 'instant' })
  const getTarget = () =>
    element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (!smooth || reducedMotion) {
    scrollTo(getTarget())
    return
  }

  const startPosition = window.scrollY
  let startTime = null
  let frameId = null

  // Ręczne przewinięcie przez użytkownika przerywa animację
  const cancel = () => {
    cancelAnimationFrame(frameId)
    window.removeEventListener('wheel', cancel)
    window.removeEventListener('touchstart', cancel)
    cancelCurrentScroll = null
  }

  const animate = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const progress = Math.min((currentTime - startTime) / DURATION, 1)

    scrollTo(
      startPosition + (getTarget() - startPosition) * easeInOutCubic(progress)
    )

    if (progress < 1) {
      frameId = requestAnimationFrame(animate)
    } else {
      cancel()
    }
  }

  window.addEventListener('wheel', cancel, { passive: true })
  window.addEventListener('touchstart', cancel, { passive: true })
  cancelCurrentScroll = cancel
  frameId = requestAnimationFrame(animate)
}
