/**
 * Kontroler obsługujący wysyłkę formularza kontaktowego przez Nodemailer.
 * Zawiera ochronę antyspamową (honeypot, time-trap < 3s), twardą walidację pól (w tym wymaganego
 * prawdziwego telefonu), białą listę dozwolonych pakietów oraz blokadę jednorazowych domen e-mail.
 */
import { transporter } from '../config/mailer.js'
import { sanitizeInput } from '../utils/sanitize.js'
import { buildContactEmailHtml } from '../utils/emailTemplate.js'

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const PHONE_REGEX = /^[0-9+\s()-]{9,15}$/

const ALLOWED_PACKAGES = [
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

const MIN_FILL_TIME_MS = 3000

// <--- TUTAJ ZNAJDUJE SIĘ ZAKTUALIZOWANA FUNKCJA --->
function isFakePhoneNumber(phone) {
  const digitsOnly = phone.replace(/\D/g, '').replace(/^48(?=\d{9}$)/, '')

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

export async function handleContactSubmission(req, res) {
  try {
    const {
      name,
      email,
      phone,
      packageType,
      message,
      consent,
      website,
      formLoadedAt,
    } = req.body

    // 1. Pułapka na boty (Honeypot)
    if (website) {
      return res.status(200).json({ message: 'Dziękujemy! Wiadomość została wysłana.' })
    }

    // 2. Pułapka czasowa (Time-trap)
    const loadedTimestamp = Number(formLoadedAt)
    if (!loadedTimestamp || Date.now() - loadedTimestamp < MIN_FILL_TIME_MS) {
      return res.status(400).json({
        error: 'Formularz został wysłany zbyt szybko. Odczekaj chwilę i spróbuj ponownie.',
      })
    }

    // 3. Czyszczenie danych wejściowych
    const cleanName = sanitizeInput(name)
    const cleanEmail = sanitizeInput(email)
    const cleanPhone = sanitizeInput(phone)
    const cleanPackage = sanitizeInput(packageType)
    const cleanMessage = sanitizeInput(message)

    // 4. Biała lista pakietów
    if (!ALLOWED_PACKAGES.includes(cleanPackage)) {
      return res.status(400).json({ error: 'Wybierz poprawny pakiet z listy.' })
    }

    // 5. Walidacja imienia / firmy
    if (cleanName.length < 2 || cleanName.length > 60) {
      return res.status(400).json({
        error: 'Imię lub nazwa firmy musi mieć od 2 do 60 znaków.',
      })
    }

    // 6. Walidacja adresu e-mail i blokada jednorazowych domen
    if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 100) {
      return res.status(400).json({ error: 'Podaj poprawny adres e-mail.' })
    }

    const emailDomain = cleanEmail.split('@')[1]?.toLowerCase()
    if (BLOCKED_EMAIL_DOMAINS.includes(emailDomain)) {
      return res.status(400).json({
        error: 'Prosimy o podanie stałego adresu e-mail (nie tymczasowego).',
      })
    }

    // 7. Walidacja numeru telefonu (wymagany + blokada fałszywych numerów)
    if (!cleanPhone || !PHONE_REGEX.test(cleanPhone)) {
      return res.status(400).json({
        error: 'Podaj poprawny numer telefonu (9–15 cyfr).',
      })
    }

    if (isFakePhoneNumber(cleanPhone)) {
      return res.status(400).json({
        error: 'Podaj prawdziwy numer kontaktowy.',
      })
    }

    // 8. Walidacja opisu projektu
    if (cleanMessage.length < 15 || cleanMessage.length > 1000) {
      return res.status(400).json({
        error: 'Opis projektu musi mieć od 15 do 1000 znaków.',
      })
    }

    if (cleanMessage.split(' ').length < 2) {
      return res.status(400).json({
        error: 'Opis projektu powinien składać się z kilku słów.',
      })
    }

    // 9. Zgoda RODO
    if (consent !== true) {
      return res.status(400).json({
        error: 'Wymagana jest zgoda na przetwarzanie danych osobowych.',
      })
    }

    // 10. Wysyłka sformatowanego maila przez Nodemailer
    const emailHtml = buildContactEmailHtml({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      packageType: cleanPackage,
      message: cleanMessage,
    })

    await transporter.sendMail({
      from: `"KGI360Tech — Formularz" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: cleanEmail,
      subject: `Nowe zapytanie (${cleanPackage}) — ${cleanName}`,
      html: emailHtml,
    })

    return res.status(200).json({ message: 'Dziękujemy! Wiadomość została wysłana.' })
  } catch (error) {
    console.error('Błąd wysyłki Nodemailer:', error)
    return res.status(500).json({
      error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.',
    })
  }
}