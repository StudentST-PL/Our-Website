import { useEffect, useRef } from 'react'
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

  useEffect(() => {
    let ticking = false

    const updateHue = () => {
      const nav = navRef.current
      if (nav) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight
        const progress =
          maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0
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
    if (!isInternalLink(href) || !onNavigate) return
    onNavigate(e, toPath(href))
  }

  // Opcjonalnie ukrywa zdublowany link "Kontakt", skoro masz już przycisk po prawej
  const centerLinks = navLinks.filter(
    (link) => toPath(link.href) !== '/kontakt'
  )

  return (
    <nav
      ref={navRef}
      className="bg-[#0b0e14]/70 border-b border-gray-800/80 py-4 px-6 lg:px-8 backdrop-blur-md top-0 z-50 fixed inset-x-0"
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

        <div className="flex items-center gap-1 bg-[#11151f]/80 border border-gray-800/80 rounded-full p-1.5 backdrop-blur-sm">
          {centerLinks.map((link, index) => {
            const internal = isInternalLink(link.href)
            const linkPath = internal ? toPath(link.href) : link.href
            const isActive = internal && activePath === linkPath

            return (
              <a
                key={link.label}
                href={linkPath}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`group relative px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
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

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/pakiety"
            onClick={(e) => handleLinkClick(e, '#pakiety')}
            className="px-4 py-2 text-sm font-medium text-gray-100 border border-gray-700/90 rounded-lg hover:bg-blue-500/10 hover:border-blue-400/50 transition-colors"
          >
            Wycena
          </a>
          <a
            href="/kontakt"
            onClick={(e) => handleLinkClick(e, '#kontakt')}
            className="px-4 py-2 text-sm font-medium text-black bg-white rounded-lg hover:bg-gray-200 transition-colors"
          >
            Kontakt
          </a>
        </div>
      </div>
    </nav>
  )
}