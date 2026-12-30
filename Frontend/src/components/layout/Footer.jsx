/**
- Minimalistyczna stopka strony KGI360Tech — zachowuje oryginalny, jednolinijkowy układ
- z dodanym przyciskiem otwierającym modal Polityki prywatności (RODO)
- oraz płynną animacją niebieskiej poświaty przesuwającej się od krawędzi do krawędzi.
 */
import { useState } from 'react'
import PrivacyPolicyModal from '../ui/PrivacyPolicyModal'
import { COOKIE_BANNER_COPY } from '../../data/cookieConsent'

export default function Footer({ onOpenCookieSettings }) {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false)

  const handleOpenCookiesFromPrivacy = () => {
    setIsPrivacyOpen(false)
    onOpenCookieSettings?.()
  }

  return (
    <>
      <style>{`
        @keyframes footerLinePingPong {
          0% {
            left: 0%;
            transform: translateX(0%);
          }
          100% {
            left: 100%;
            transform: translateX(-100%);
          }
        }

        .animate-footer-glow {
          animation: footerLinePingPong 7s ease-in-out infinite alternate;
        }
      `}</style>

      <footer className="relative bg-[#0b0e14]/70 backdrop-blur-md border-t border-gray-800/80 py-8 px-4 sm:px-6 overflow-hidden">
        {/* Animowana niebieska linijka odbijająca się od lewej do prawej */}
        <div
          className="pointer-events-none absolute top-0 w-[320px] h-[1px] bg-gradient-to-r from-transparent via-blue-500/80 to-transparent shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-footer-glow"
        />

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-4 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-gray-300">KGI360Tech</span>.
            Wszystkie prawa zastrzeżone.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() => setIsPrivacyOpen(true)}
              className="min-h-11 lg:pointer-fine:min-h-0 text-gray-400 hover:text-blue-400 underline underline-offset-4 transition-colors cursor-pointer"
            >
              Polityka prywatności
            </button>

            <span className="text-gray-700 hidden sm:inline">•</span>

            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="min-h-11 lg:pointer-fine:min-h-0 text-gray-400 hover:text-blue-400 underline underline-offset-4 transition-colors cursor-pointer"
            >
              {COOKIE_BANNER_COPY.footerTriggerLabel}
            </button>

            <span className="text-gray-700 hidden sm:inline">•</span>

            <p>
              Projekt i realizacja:{' '}
              <span className="text-gray-300">KGI360Tech</span>
            </p>
          </div>
        </div>
      </footer>

      <PrivacyPolicyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        onOpenCookieSettings={handleOpenCookiesFromPrivacy}
      />
    </>
  )
}