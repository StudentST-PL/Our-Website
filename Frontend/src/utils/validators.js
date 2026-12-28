/**
 * Reguły walidacji i sanityzacji formularza kontaktowego po stronie klienta.
 * Sprawdza długości znaków, wymagany telefon (wraz z blokadą fałszywych numerów), format e-mail,
 * blokuje tymczasowe domeny i podpowiada literówki (np. @gmial.com).
 */
export function sanitizeText(value) {
  return value.replace(/[<>]/g, '')
}

// Reguły muszą być zgodne z Backend/src/validation.php
const EMAIL_REGEX =
  /^(?=.{1,64}@)(?!\.)(?!.*\.\.)[a-zA-Z0-9._%+-]+(?<!\.)@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/
const PHONE_REGEX = /^\(?\+?[0-9\s()-]+$/

export const ALLOWED_PACKAGES = [
  'Starter Pack (300 zł)',
  'Starter Pack + (500 zł)',
  'Premium Pack + (800 zł)',
  'Gold Pack (1500 zł)',
  'Projekt indywidualny',
  'Kontakt bezpośredni',
]

const BLOCKED_EMAIL_DOMAINS = [
  '10minutemail.com',
  'temp-mail.org',
  'guerrillamail.com',
  'mailinator.com',
  'throwawaymail.com',
  'yopmail.com',
  'trashmail.com',
]

const DOMAIN_TYPOS = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmail.pl': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'hotmal.com': 'hotmail.com',
  'wp.pl.': 'wp.pl',
  'onet.pl.': 'onet.pl',
}

export const FORM_LIMITS = {
  name: { min: 2, max: 60 },
  email: { max: 100 },
  phone: { minDigits: 9, maxDigits: 15, max: 25 },
  message: { min: 15, max: 1000 },
}

export function getEmailSuggestion(email) {
  const trimmed = email.trim()
  const parts = trimmed.split('@')
  if (parts.length !== 2) return null

  const [localPart, domainPart] = parts
  const correctedDomain = DOMAIN_TYPOS[domainPart.toLowerCase()]
  if (!correctedDomain || !localPart) return null

  return `${localPart}@${correctedDomain}`
}

function isFakePhoneNumber(phone) {
  const digitsOnly = phone.replace(/\D/g, '').replace(/^(?:00)?48(?=\d{9}$)/, '')

  // 1. Wszystkie cyfry takie same (np. 111111111, 222222222)
  if (/^(\d)\1+$/.test(digitsOnly)) return true

  // 2. Powtarzające się wzorce (np. 232232232, 121212121, 45454545)
  if (/^(.+)\1+$/.test(digitsOnly)) return true

  // 3. Zbyt mało różnych cyfr w całym numerze (np. 232323232, 505050505)
  if (digitsOnly.length >= 9 && new Set(digitsOnly).size < 3) return true

  // 4. Oczywiste ciągi rosnące/malejące
  const fakeSequences = ['123456789', '987654321', '012345678', '876543210']
  if (fakeSequences.includes(digitsOnly)) return true

  // 5. Polski numer 9-cyfrowy nie zaczyna się od 0
  if (digitsOnly.length === 9 && digitsOnly.startsWith('0')) return true

  return false
}

export function validateField(fieldName, values) {
  switch (fieldName) {
    case 'packageType': {
      if (!values.packageType || !ALLOWED_PACKAGES.includes(values.packageType)) {
        return 'Wybierz interesujący pakiet lub opcję kontaktu bezpośredniego.'
      }
      return undefined
    }

    case 'name': {
      const trimmedName = values.name.trim().replace(/\s+/g, ' ')
      if (!trimmedName) {
        return 'Podaj swoje imię lub nazwę firmy.'
      }
      if (trimmedName.length < FORM_LIMITS.name.min) {
        return `Minimum ${FORM_LIMITS.name.min} znaki.`
      }
      if (trimmedName.length > FORM_LIMITS.name.max) {
        return `Maksymalnie ${FORM_LIMITS.name.max} znaków.`
      }
      return undefined
    }

    case 'email': {
      const trimmedEmail = values.email.trim()
      if (!trimmedEmail) {
        return 'Podaj swój adres e-mail.'
      }
      if (!trimmedEmail.includes('@')) {
        return 'Adres e-mail musi zawierać znak @.'
      }
      if (!EMAIL_REGEX.test(trimmedEmail)) {
        return 'Podaj poprawny adres e-mail (np. jan@gmail.com).'
      }
      if (trimmedEmail.length > FORM_LIMITS.email.max) {
        return `Maksymalnie ${FORM_LIMITS.email.max} znaków.`
      }
      const domain = trimmedEmail.split('@')[1]?.toLowerCase()
      if (BLOCKED_EMAIL_DOMAINS.includes(domain)) {
        return 'Jednorazowe adresy e-mail nie są obsługiwane.'
      }
      return undefined
    }

    case 'phone': {
      const trimmedPhone = values.phone.trim()
      if (!trimmedPhone) {
        return 'Podaj swój numer telefonu.'
      }
      const digitCount = trimmedPhone.replace(/\D/g, '').length
      if (
        !PHONE_REGEX.test(trimmedPhone) ||
        trimmedPhone.length > FORM_LIMITS.phone.max ||
        digitCount < FORM_LIMITS.phone.minDigits ||
        digitCount > FORM_LIMITS.phone.maxDigits
      ) {
        return 'Podaj poprawny numer telefonu (9–15 cyfr).'
      }
      if (isFakePhoneNumber(trimmedPhone)) {
        return 'Podaj prawdziwy numer kontaktowy.'
      }
      return undefined
    }

    case 'message': {
      const trimmedMessage = values.message.trim().replace(/\s+/g, ' ')
      if (!trimmedMessage) {
        return 'Opisz krótko swój projekt.'
      }
      if (trimmedMessage.length < FORM_LIMITS.message.min) {
        return `Wpisz jeszcze minimum ${FORM_LIMITS.message.min - trimmedMessage.length} znaków.`
      }
      if (trimmedMessage.length > FORM_LIMITS.message.max) {
        return `Przekroczono limit ${FORM_LIMITS.message.max} znaków.`
      }
      if (trimmedMessage.split(' ').length < 2) {
        return 'Opis projektu powinien składać się z kilku słów.'
      }
      return undefined
    }

    case 'consent': {
      if (!values.consent) {
        return 'Zaznacz zgodę na kontakt w sprawie wyceny.'
      }
      return undefined
    }

    default:
      return undefined
  }
}

export function validateContactForm(values) {
  const fields = ['packageType', 'name', 'email', 'phone', 'message', 'consent']
  const errors = {}

  for (const field of fields) {
    const error = validateField(field, values)
    if (error) {
      errors[field] = error
    }
  }

  return errors
}