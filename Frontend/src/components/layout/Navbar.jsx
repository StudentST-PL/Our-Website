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
  const handleLinkClick = (e, href) => {
    if (!isInternalLink(href) || !onNavigate) return
    onNavigate(e, toPath(href))
  }

  return (
    <nav className="bg-[#0b0e14]/40 border-b border-gray-800/80 text-gray-500 py-5.5 px-8 backdrop-blur-sm top-0 z-50 fixed inset-x-0">
      <div className="flex justify-between items-center">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="inline-flex items-center transition-opacity hover:opacity-90"
        >
          <Logo
            stacked={false}
            iconClassName="h-11 w-auto"
            className="gap-1.5"
          />
        </a>

        <div className="flex items-center gap-30 text-gray-300 text-sm font-medium">
          {navLinks.map((link) => {
            const internal = isInternalLink(link.href)
            const linkPath = internal ? toPath(link.href) : link.href
            const isActive = internal && activePath === linkPath

            return (
              <a
                key={link.label}
                href={linkPath}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`transition-colors ${
                  isActive ? 'text-blue-400' : 'hover:text-white'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/pakiety"
            onClick={(e) => handleLinkClick(e, '#pakiety')}
            className="px-4 py-2 text-sm font-medium text-white border border-grey-100 rounded-lg hover:bg-gray-800 hover:border-gray-500 transition-colors"
          >
            Wycena
          </a>
          <a
            href="/kontakt"
            onClick={(e) => handleLinkClick(e, '#kontakt')}
            className="px-4 py-2 text-sm font-medium text-black bg-white border rounded-lg hover:bg-gray-200 transition-colors"
          >
            Kontakt
          </a>
        </div>
      </div>
    </nav>
  )
}