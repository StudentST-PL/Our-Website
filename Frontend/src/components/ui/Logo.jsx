/**
 * Komponent: Logo (KGI360Tech)
 * Animowany sygnet SVG (okno przeglądarki + orbita 360° z planetką) i opcjonalny napis HTML.
 * Wnętrze okna jest przezroczyste dzięki <mask> — działa bez łatek na glassmorphism/gradientach.
 *
 * Propsy:
 * - className      (string, dom. '')           — dodatkowe klasy kontenera
 * - iconClassName  (string, dom. 'h-16 w-auto') — rozmiar samego sygnetu SVG
 * - duration       (string, dom. '6s')         — czas pełnego obrotu planetki (np. '4s', '8s')
 * - showText       (bool,   dom. true)         — pokaż/ukryj napis KGI360Tech
 * - stacked        (bool,   dom. true)         — true: sygnet nad napisem | false: obok siebie
 *
 * Struktura SVG (viewBox="0 0 160 112", środek orbity: 80, 56):
 * - <defs>:
 *   - orbitId  — pełna ścieżka elipsy (rx=66, ry=25); 1. połowa = tył (góra), 2. połowa = przód (dół)
 *   - glowId   — rozmycie / poświata planetki (stdDeviation="3.5")
 *   - maskId   — wycina obszar okna (x=46, y=34, w=68, h=44, rx=6) z tylnej warstwy orbity
 * - Warstwa 1 (tył):   górna połowa orbity (opacity 0.7) + kropka widoczna przez 0–50% cyklu
 * - Warstwa 2 (środek): ramka okna przeglądarki, pasek, 3 kropki i symbol </>
 * - Warstwa 3 (przód): dolna połowa orbity + kropka widoczna przez 50–100% cyklu
 * - Napis HTML:        KGI (white) | 360 (blue-400) | Tech (slate-300)
 *
 * Szybkie edycje:
 * - Kolory:      ramka/tył orbity (#3b82f6), przód/ikona (#60a5fa), przednia kropka (#7dd3fc)
 * - Kąt orbity:  zmień jednocześnie oba `transform="rotate(-28 80 56)"` (Warstwa 1 i 3)
 * - Wielkość kropki: zmień `r="4.8"` na obu elementach <circle> z animateMotion
 * - Kierunek:    dodaj `keyPoints="1;0" keyTimes="0;1"` do obu <animateMotion>
 * - Kształt okna: przy zmianie wymiarów <rect> w Warstwie 2 zaktualizuj identyczny <rect> w <mask>
 *
 * Uwaga: useId() izoluje ID ścieżki, filtra i maski — komponent można bez konfliktu używać
 * wielokrotnie na jednej stronie (np. jednocześnie w Navbar i Footer).
 */

import { useId } from 'react'

export default function Logo({
  className = '',
  iconClassName = 'h-16 w-auto',
  duration = '6s',
  showText = true,
  stacked = true,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const orbitId = `kgi-orbit-${uid}`
  const glowId = `kgi-glow-${uid}`
  const maskId = `kgi-mask-${uid}`

  return (
    <div
      className={`inline-flex ${
        stacked ? 'flex-col items-center gap-1' : 'flex-row items-center gap-2'
      } select-none ${className}`}
    >
      <svg
        viewBox="0 0 160 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={showText}
        role={!showText ? 'img' : undefined}
        aria-label={!showText ? 'KGI360Tech' : undefined}
        className={`shrink-0 overflow-visible ${iconClassName}`}
      >
        <defs>
          <path
            id={orbitId}
            d="M 14 56 A 66 25 0 1 1 146 56 A 66 25 0 1 1 14 56 Z"
          />

          <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Maska wycinająca dokładnie obszar okna przeglądarki z tylnej orbity */}
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="-40"
            y="-40"
            width="240"
            height="192"
          >
            <rect x="-40" y="-40" width="240" height="192" fill="white" />
            <rect x="46" y="34" width="68" height="44" rx="6" fill="black" />
          </mask>
        </defs>

        {/* WARSTWA 1: Tylna połowa orbity (przycięta maską za oknem) */}
        <g mask={`url(#${maskId})`}>
          <g transform="rotate(-28 80 56)">
            <path
              d="M 14 56 A 66 25 0 0 1 146 56"
              stroke="#3b82f6"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle r="4.8" fill="#60a5fa" filter={`url(#${glowId})`}>
              <animateMotion
                dur={duration}
                repeatCount="indefinite"
                calcMode="linear"
              >
                <mpath href={`#${orbitId}`} />
              </animateMotion>
              <animate
                attributeName="opacity"
                values="1;0"
                keyTimes="0;0.5"
                calcMode="discrete"
                dur={duration}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        </g>

        {/* WARSTWA 2: Przezroczyste okno przeglądarki z symbolem </> */}
        <g>
          <rect
            x="46"
            y="34"
            width="68"
            height="44"
            rx="6"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
          />
          <line
            x1="46"
            y1="45"
            x2="114"
            y2="45"
            stroke="#3b82f6"
            strokeWidth="2.5"
          />
          <circle cx="53.5" cy="39.5" r="1.8" fill="#60a5fa" />
          <circle cx="60" cy="39.5" r="1.8" fill="#60a5fa" />
          <circle cx="66.5" cy="39.5" r="1.8" fill="#60a5fa" />
          <path
            d="M 71 55 L 64 61.5 L 71 68 M 89 55 L 96 61.5 L 89 68 M 83 53.5 L 77 69.5"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* WARSTWA 3: Przednia połowa orbity */}
        <g transform="rotate(-28 80 56)">
          <path
            d="M 146 56 A 66 25 0 0 1 14 56"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle r="4.8" fill="#7dd3fc" filter={`url(#${glowId})`}>
            <animateMotion
              dur={duration}
              repeatCount="indefinite"
              calcMode="linear"
            >
              <mpath href={`#${orbitId}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1"
              keyTimes="0;0.5"
              calcMode="discrete"
              dur={duration}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>

      {showText && (
        <span className="text-xl font-bold leading-none tracking-tight text-white">
          KGI<span className="text-blue-400">360</span>
          <span className="text-slate-300">Tech</span>
        </span>
      )}
    </div>
  )
}