/**
 * Łączy adres w przeglądarce (np. /kontakt) z sekcjami strony:
 * - kliknięcie w link zmienia URL i płynnie zjeżdża do sekcji,
 * - wejście bezpośrednio z linku od razu pokazuje właściwą sekcję,
 * - przyciski wstecz/dalej wracają do poprzednich sekcji.
 */
import { useEffect } from 'react'
import { navLinks } from '../data/navigation'
import { scrollToSection } from './scrollToSection'

const getCurrentPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

const scrollToCurrentPath = (options) => {
  const link = navLinks.find(({ path }) => path === getCurrentPath())
  if (link) scrollToSection(link.sectionId, options)
}

export function useSectionNavigation() {
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    const handlePopState = () => scrollToCurrentPath()
    const handleLoad = () => scrollToCurrentPath({ smooth: false })

    // O pozycji decyduje adres, a nie zapamiętany przez przeglądarkę scroll
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', handlePopState)

    scrollToCurrentPath({ smooth: false })
    // Obrazki mogą zmienić wysokość strony, więc po ich wczytaniu poprawiamy pozycję
    if (document.readyState !== 'complete') {
      window.addEventListener('load', handleLoad)
    }

    return () => {
      window.history.scrollRestoration = previousRestoration
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  return (event, { path, sectionId }) => {
    // Ctrl/Cmd/Shift + klik ma nadal otwierać link w nowej karcie lub oknie
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()

    if (getCurrentPath() !== path) window.history.pushState(null, '', path)
    scrollToSection(sectionId)
  }
}
