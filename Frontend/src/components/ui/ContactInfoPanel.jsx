/**
 * Lewy panel sekcji kontaktowej — zawiera nagłówek, karty informacyjne o czasie odpowiedzi
 * oraz przycisk szybkiego kopiowania adresu e-mail do schowka.
 */

import { useRef, useState } from 'react'
import { CONTACT_EMAIL, CONTACT_HIGHLIGHTS } from '../../data/contactData'

export default function ContactInfoPanel() {
  // null | 'copied' | 'failed'
  const [copyStatus, setCopyStatus] = useState(null)
  const emailRef = useRef(null)
  const copied = copyStatus === 'copied'

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopyStatus('copied')
    } catch {
      // Brak dostępu do schowka: zaznaczamy adres, żeby dało się go skopiować ręcznie
      window.getSelection()?.selectAllChildren(emailRef.current)
      setCopyStatus('failed')
    }
    setTimeout(() => setCopyStatus(null), 2500)
  }

  return (
    <div className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-8">
      <div>
        <p className="text-xs font-mono font-semibold text-blue-500 uppercase tracking-widest mb-4">
          Kontakt
        </p>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-4">
          Porozmawiajmy o Twojej stronie
        </h2>

        <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6 sm:mb-8">
          Opowiedz nam krótko o swoim pomyśle. Wrócimy z konkretną propozycją,
          harmonogramem i bezpłatną wyceną.
        </p>

        <div className="space-y-3">
          {CONTACT_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3.5 bg-[#0b0e14]/80 border border-gray-800/80 rounded-xl p-4"
            >
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                {item.iconType === 'clock' ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-xs font-mono text-blue-400 uppercase mb-0.5">
                  {item.eyebrow}
                </p>
                <p className="text-sm font-medium text-gray-200">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-gray-800/80">
        <p className="text-xs text-gray-400 mb-2.5">
          Wolisz napisać bezpośrednio ze swojej skrzynki?
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0b0e14] border border-gray-800 hover:border-gray-700 rounded-xl px-4 py-3 transition-colors">
          <div className="flex items-center gap-2.5 min-w-0">
            <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span ref={emailRef} className="text-sm font-mono text-white">
              {CONTACT_EMAIL}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`min-h-11 lg:pointer-fine:min-h-0 px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer shrink-0 ${
              copied
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20'
            }`}
          >
            {copied
              ? 'Skopiowano ✓'
              : copyStatus === 'failed'
                ? 'Skopiuj ręcznie'
                : 'Kopiuj'}
          </button>
        </div>
      </div>
    </div>
  )
}