import { navLinks } from '../../data/navigation'
import Logo from '../ui/Logo'

export default function Navbar() {
  const handleSmoothScroll = (e, href) => {
    if (!href.startsWith('#')) return
    e.preventDefault()

    const targetId = href.slice(1)
    const element = document.getElementById(targetId)
    if (!element) return

    const navbarOffset = 80
    const startPosition = window.scrollY
    const targetPosition =
      element.getBoundingClientRect().top + window.scrollY - navbarOffset
    const distance = targetPosition - startPosition
    const duration = 700 // czas zjazdu w milisekundach (0.7s)
    let startTime = null

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      window.scrollTo(0, startPosition + distance * easeInOutCubic(progress))

      if (elapsed < duration) {
        requestAnimationFrame(animation)
      }
    }

    requestAnimationFrame(animation)
  }

  return (
    <nav className="bg-[#0b0e14]/40 border-b border-gray-800/80 text-gray-500 py-5.5 px-8 backdrop-blur-sm top-0 z-50 fixed inset-x-0">
      <div className="flex justify-between items-center">
        <a
          href="#hero"
          onClick={(e) => handleSmoothScroll(e, '#hero')}
          className="inline-flex items-center transition-opacity hover:opacity-90"
        >
          <Logo
            stacked={false}
            iconClassName="h-11 w-auto"
            className="gap-1.5"
          />
        </a>

        <div className="flex items-center gap-30 text-gray-300 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#pakiety"
            onClick={(e) => handleSmoothScroll(e, '#pakiety')}
            className="px-4 py-2 text-sm font-medium text-white border border-grey-100 rounded-lg hover:bg-gray-800 hover:border-gray-500 transition-colors"
          >
            Wycena
          </a>
          <a
            href="#kontakt"
            onClick={(e) => handleSmoothScroll(e, '#kontakt')}
            className="px-4 py-2 text-sm font-medium text-black bg-white border rounded-lg hover:bg-gray-200 transition-colors"
          >
            Kontakt
          </a>
        </div>
      </div>
    </nav>
  )
}