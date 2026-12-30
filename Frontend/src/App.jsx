import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/layout/Navbar'
import LayeredWavesBackground from './components/background/LayeredWavesBackground'
import Footer from './components/layout/Footer'
import CookieBanner from './components/layout/CookieBanner'
import HomePage from './pages/HomePage'
import { navLinks } from './data/navigation'
import { useCookieConsent } from './hooks/useCookieConsent'

const NAVBAR_OFFSET = 80
const SCROLL_DURATION = 700 // czas zjazdu w milisekundach (0.7s)

// Opcjonalne aliasy, jeśli adres URL ma być inny niż id sekcji
const PATH_ALIASES = {
  // '/cennik': 'pakiety',
}

const normalizePath = (pathname) => {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return clean === '/hero' ? '/' : clean
}

const getSectionId = (path) => PATH_ALIASES[path] ?? path.slice(1)

// Ostatnia sekcja z menu, która minęła górną część ekranu
const getVisiblePath = () => {
  const { scrollHeight, clientHeight } = document.documentElement
  if (window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2) {
    return navLinks.at(-1).path
  }

  const line = NAVBAR_OFFSET + clientHeight * 0.25
  const visible = navLinks.findLast(({ sectionId }) => {
    const element = document.getElementById(sectionId)
    return element && element.getBoundingClientRect().top <= line
  })
  return visible?.path ?? '/'
}

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function App() {
  const {
    preferences,
    isBannerVisible,
    isSettingsOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    toggleCategory,
    openSettings,
    closeSettings,
  } = useCookieConsent()
  const [activePath, setActivePath] = useState(() =>
    normalizePath(window.location.pathname)
  )
  const frameRef = useRef(null)

  // elementId pozwala zjechać do konkretnego miejsca w sekcji zamiast na jej początek
  const scrollToPath = useCallback((path, animated = true, elementId) => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = null
    }

    const targetPath = normalizePath(path)
    let targetPosition = 0

    if (targetPath !== '/') {
      const element = document.getElementById(
        elementId ?? getSectionId(targetPath)
      )
      if (!element) return false

      targetPosition = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
      )
    }

    if (!animated) {
      window.scrollTo({ top: targetPosition, left: 0, behavior: 'instant' })
      return true
    }

    const startPosition = window.scrollY
    const distance = targetPosition - startPosition
    if (Math.abs(distance) < 1) return true

    let startTime = null

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / SCROLL_DURATION, 1)

      window.scrollTo({
        top: startPosition + distance * easeInOutCubic(progress),
        left: 0,
        behavior: 'instant',
      })

      if (elapsed < SCROLL_DURATION) {
        frameRef.current = requestAnimationFrame(animation)
      } else {
        frameRef.current = null
      }
    }

    frameRef.current = requestAnimationFrame(animation)
    return true
  }, [])

  const handleNavigate = (e, path, elementId) => {
    // Pozwól normalnie otwierać link w nowej karcie (Ctrl+klik / środkowy przycisk)
    if (
      e &&
      (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    ) {
      return
    }
    e?.preventDefault()

    const targetPath = normalizePath(path)
    if (
      targetPath !== '/' &&
      !document.getElementById(getSectionId(targetPath))
    ) {
      return
    }

    if (normalizePath(window.location.pathname) !== targetPath) {
      window.history.pushState(null, '', targetPath)
    }

    setActivePath(targetPath)
    scrollToPath(targetPath, true, elementId)
  }

  useEffect(() => {
    const initialPath = normalizePath(window.location.pathname)
    if (initialPath !== '/') {
      scrollToPath(initialPath, false)
    }

    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname)
      setActivePath(nextPath)
      scrollToPath(nextPath, true)
    }

    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [scrollToPath])

  // Podświetla w menu sekcję, którą użytkownik właśnie ogląda
  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        // W trakcie zjazdu po kliknięciu zostaje podświetlony cel
        if (frameRef.current === null) setActivePath(getVisiblePath())
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ position: 'relative', zIndex: 0 }}>
      <LayeredWavesBackground />
      <Navbar activePath={activePath} onNavigate={handleNavigate} />
      <HomePage onNavigate={handleNavigate} />
      <Footer onOpenCookieSettings={openSettings} />
      <CookieBanner
        isBannerVisible={isBannerVisible}
        isSettingsOpen={isSettingsOpen}
        preferences={preferences}
        onAcceptAll={acceptAll}
        onRejectOptional={rejectOptional}
        onSavePreferences={savePreferences}
        onToggleCategory={toggleCategory}
        onOpenSettings={openSettings}
        onCloseSettings={closeSettings}
      />
    </div>
  )
}

export default App