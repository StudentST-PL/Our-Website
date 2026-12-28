import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../../data/navigation'
import Logo from '../ui/Logo'

const isInternalLink = (href) =>
  Boolean(
    href &&
      (href.startsWith('#') ||
        (href.startsWith('/') && !href.startsWith('//')))
  )

const toPath = (href) => {
  if (!href || href === '#hero' || href === '/') return '/'
  if (href.startsWith('#')) return `/${href.slice(1)}`
  return href.replace(/\/+$/, '') || '/'
}

export default function Navbar({ activePath = '/', onNavigate }) {
  const navRef = useRef(null)
  const menuButtonRef = useRef(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Menu mobilne zamyka się klawiszem Escape i dotknięciem poza nim
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    const handlePointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    let ticking = false

    const updateHue = () => {
      const nav = navRef.current
      if (nav) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight
        const progress =
          maxScroll > 0
            ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
            : 0

        // 0deg u góry (sky/blue-400) -> +20deg na dole (głębszy kobaltowy niebieski)
        nav.style.setProperty('--nav-hue', `${(progress * 20).toFixed(1)}deg`)
      }
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateHue)
      }
    }

    updateHue()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const handleLinkClick = (e, href) => {
    setIsMenuOpen(false)
    if (!isInternalLink(href) || !onNavigate) return
    onNavigate(e, toPath(href))
  }

  // Ukrywa zdublowany link "Kontakt" ze środka, bo jest już przycisk po prawej
  const centerLinks = navLinks.filter(
    (link) => toPath(link.path) !== '/kontakt'
  )
  const isContactActive = activePath === '/kontakt'

  return (
    <nav
      ref={navRef}
      className="bg-[#0b0e14]/70 border-b border-gray-800/80 py-4 px-4 sm:px-6 lg:px-8 backdrop-blur-md top-0 z-50 fixed inset-x-0"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="inline-flex items-center shrink-0 transition-opacity hover:opacity-90"
        >
          <Logo
            stacked={false}
            iconClassName="h-10 w-auto"
            className="gap-1.5"
          />
        </a>

        <div className="hidden lg:flex items-center gap-1 bg-[#11151f]/80 border border-gray-800/80 rounded-full p-1.5 backdrop-blur-sm">
          {centerLinks.map((link, index) => {
            const internal = isInternalLink(link.path)
            const linkPath = internal ? toPath(link.path) : link.path
            const isActive = internal && activePath === linkPath

            return (
              <a
                key={link.label}
                href={linkPath}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={`group relative px-4 py-1.5 pointer-coarse:py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500/12 ring-1 ring-blue-400/25 shadow-[0_0_16px_rgba(59,130,246,0.16)]'
                    : 'hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className="nav-blue-flow"
                  style={{
                    animationDelay: `${index * -1.4}s`,
                    ...(isActive ? { '--nav-bright': '1.16' } : {}),
                  }}
                >
                  {link.label}
                </span>
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/pakiety"
            onClick={(e) => handleLinkClick(e, '#pakiety')}
            className="hidden lg:inline-block px-3.5 py-2 pointer-coarse:py-2.5 rounded-full text-sm font-medium text-gray-300 hover:text-blue-300 whitespace-nowrap transition-colors duration-300"
          >
            Wycena
          </a>

          <a
            href="/kontakt"
            onClick={(e) => handleLinkClick(e, '#kontakt')}
            style={{ filter: 'hue-rotate(var(--nav-hue, 0deg))' }}
            className={`hidden sm:inline-block px-4 py-2.5 lg:pointer-fine:py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-all duration-300 ${
              isContactActive
                ? 'text-white bg-blue-500/25 border-blue-300/60 shadow-[0_0_24px_rgba(56,189,248,0.35)]'
                : 'text-sky-100 bg-blue-500/15 border-blue-400/40 shadow-[0_0_18px_rgba(59,130,246,0.2)] hover:bg-blue-500/25 hover:border-blue-300/60 hover:text-white hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]'
            }`}
          >
            Kontakt
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobilne"
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-blue-400/40 bg-blue-500/15 text-sky-100 transition-colors hover:bg-blue-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path
                d={isMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* MENU NA TELEFONIE I TABLECIE */}
      {isMenuOpen && (
        <div
          id="menu-mobilne"
          className="lg:hidden absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-[#0b0e14] border-b border-gray-800 px-4 sm:px-6 py-3 shadow-2xl shadow-black/60"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const linkPath = toPath(link.path)
              const isActive = activePath === linkPath

              return (
                <li key={link.label}>
                  <a
                    href={linkPath}
                    onClick={(e) => handleLinkClick(e, link.path)}
                    className={`flex items-center min-h-12 px-4 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-500/15 text-blue-300 ring-1 ring-inset ring-blue-400/25'
                        : 'text-gray-200 hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </nav>
  )
}