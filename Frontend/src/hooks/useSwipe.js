import { useRef } from 'react'

const MIN_DISTANCE = 40

/** Przesunięcie palcem w lewo/prawo na telefonie. Zwraca propsy dla elementu. */
export function useSwipe(onPrev, onNext) {
  const startRef = useRef(null)

  return {
    onTouchStart: (e) => {
      // Dwa palce to powiększanie, a nie zmiana slajdu
      startRef.current =
        e.touches.length === 1
          ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
          : null
    },
    onTouchEnd: (e) => {
      const start = startRef.current
      startRef.current = null
      if (!start) return

      const dx = e.changedTouches[0].clientX - start.x
      const dy = e.changedTouches[0].clientY - start.y
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy)) return
      if (dx > 0) onPrev()
      else onNext()
    },
  }
}
