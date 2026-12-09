/**
 * Główna sekcja formularza kontaktowego łącząca panel informacyjny z interaktywnym formularzem wyceny.
 * Obsługuje wybór pakietu w formie kafelków, pola z walidacją błędów, pułapkę honeypot oraz zgodę RODO.
 */

import Button from '../ui/Button'
import ContactInfoPanel from '../ui/ContactInfoPanel'
import { PACKAGE_OPTIONS } from '../../data/contactData'
import { useContactForm } from '../../hooks/useContactForm'
import { FORM_LIMITS } from '../../utils/validators'

export default function ContactSection() {
  const {
    values,
    errors,
    isSubmitting,
    submitStatus,
    emailSuggestion,
    handleChange,
    handleBlur,
    applyEmailSuggestion,
    handleSubmit,
  } = useContactForm()

  function handlePackageSelect(packageValue) {
    handleChange({
      target: {
        name: 'packageType',
        type: 'text',
        value: packageValue,
      },
    })
  }

  const getInputClass = (hasError) =>
    `w-full bg-[#0b0e14]/90 border rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
      hasError
        ? 'border-red-500 ring-2 ring-red-500/20 focus:border-red-400 focus:ring-red-500/30'
        : 'border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
    }`

  return (
    <section id="kontakt" className="relative bg-[#0b0e14] text-white py-24 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <div className="bg-[#11151f]/95 backdrop-blur-sm border border-gray-800/80 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          <ContactInfoPanel />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <input
              type="text"
              name="website"
              aria-hidden="true"
              value={values.website}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
              className="hidden"
            />

            {/* WYBÓR PAKIETU */}
            <div>
              <p className="block text-xs font-semibold text-gray-300 mb-2.5">
                Wybierz interesujący pakiet <span className="text-blue-500">*</span>
              </p>
              <div
                className={`grid grid-cols-2 sm:grid-cols-3 gap-2 rounded-2xl transition-all ${
                  errors.packageType ? 'p-1.5 border border-red-500 ring-2 ring-red-500/20' : ''
                }`}
              >
                {PACKAGE_OPTIONS.map((pkg) => {
                  const isSelected = values.packageType === pkg.value
                  return (
                    <button
                      key={pkg.value}
                      type="button"
                      onClick={() => handlePackageSelect(pkg.value)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-500/15 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                          : 'bg-[#0b0e14]/80 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                      }`}
                    >
                      <p className="text-xs font-semibold truncate">{pkg.label}</p>
                      <p
                        className={`text-[11px] font-mono mt-0.5 ${
                          isSelected ? 'text-blue-400' : 'text-gray-500'
                        }`}
                      >
                        {pkg.price}
                      </p>
                    </button>
                  )
                })}
              </div>
              {errors.packageType && (
                <p className="text-xs text-red-400 mt-1.5">{errors.packageType}</p>
              )}
            </div>

            {/* IMIĘ I TELEFON */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-300 mb-2">
                  Imię lub nazwa firmy <span className="text-blue-500">*</span>
                </label>
                <div className="relative">
                  <svg
                    className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={FORM_LIMITS.name.max}
                    placeholder="Jan Kowalski"
                    className={getInputClass(errors.name)}
                  />
                </div>
                {errors.name && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-gray-300 mb-2">
                  Telefon <span className="text-blue-500">*</span>
                </label>
                <div className="relative">
                  <svg
                    className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={FORM_LIMITS.phone.max}
                    placeholder="+48 500 600 700"
                    className={getInputClass(errors.phone)}
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* E-MAIL + PODPOWIEDŹ LITERÓWKI */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-300 mb-2">
                Twój adres e-mail <span className="text-blue-500">*</span>
              </label>
              <div className="relative">
                <svg
                  className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={FORM_LIMITS.email.max}
                  placeholder="jan@gmail.com"
                  className={getInputClass(errors.email)}
                />
              </div>
              {emailSuggestion && (
                <p className="text-xs text-blue-400 mt-1.5">
                  Czy chodziło Ci o{' '}
                  <button
                    type="button"
                    onClick={applyEmailSuggestion}
                    className="underline font-semibold hover:text-blue-300 cursor-pointer"
                  >
                    {emailSuggestion}
                  </button>
                  ?
                </p>
              )}
              {errors.email && (
                <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>
              )}
            </div>

            {/* OPIS PROJEKTU */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-300">
                  Krótki opis projektu <span className="text-blue-500">*</span>
                </label>
                <span className="text-[11px] font-mono text-gray-500">
                  {values.message.length} / {FORM_LIMITS.message.max}
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                autoComplete="off"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                maxLength={FORM_LIMITS.message.max}
                placeholder="Napisz, czym zajmuje się Twoja firma, ile podstron potrzebujesz lub podeślij link do strony, która Ci się podoba..."
                className={`w-full h-32 resize-none bg-[#0b0e14]/90 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
                  errors.message
                    ? 'border-red-500 ring-2 ring-red-500/20 focus:border-red-400 focus:ring-red-500/30'
                    : 'border-gray-800 hover:border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
                }`}
              />
              {errors.message && (
                <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>
              )}
            </div>

            {/* ZGODA RODO + PRZYCISK */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-sm">
                <label
                  htmlFor="contact-consent"
                  className={`flex items-start gap-2.5 cursor-pointer rounded-xl transition-all ${
                    errors.consent ? 'p-2 border border-red-500 bg-red-500/5' : ''
                  }`}
                >
                  <input
                    id="contact-consent"
                    type="checkbox"
                    name="consent"
                    checked={values.consent}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 rounded border-gray-700 bg-[#0b0e14] text-blue-500 focus:ring-blue-500 shrink-0"
                  />
                  <span className="text-[11px] text-gray-400 leading-relaxed">
                    Wyrażam zgodę na przetwarzanie moich danych przez{' '}
                    <strong className="text-gray-300">KGI360Tech</strong> w celu
                    przygotowania wyceny.
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-xs text-red-400 mt-1">{errors.consent}</p>
                )}
              </div>

              <Button
                type="submit"
                className={`shrink-0 px-7 py-3.5 text-sm ${
                  isSubmitting ? 'opacity-60 pointer-events-none' : ''
                }`}
              >
                {isSubmitting ? 'Wysyłanie...' : 'Wyślij wiadomość →'}
              </Button>
            </div>

            {/* KOMUNIKAT WYSYŁKI */}
            {submitStatus && (
              <div
                className={`p-4 rounded-xl border text-xs font-medium ${
                  submitStatus.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/40 text-red-300'
                }`}
              >
                {submitStatus.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}