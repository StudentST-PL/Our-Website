/**
 * Stałe dane dla sekcji kontaktowej: adres e-mail firmy, lista kafelków pakietów do wyboru
 * oraz karty informacyjne wyświetlane w lewym panelu.
 */

export const CONTACT_EMAIL = 'kontakt@kgi360tech.pl'

export const PACKAGE_OPTIONS = [
  { label: 'Starter Pack', price: '300 zł', value: 'Starter Pack (300 zł)' },
  { label: 'Starter Pack +', price: '500 zł', value: 'Starter Pack + (500 zł)' },
  { label: 'Premium Pack +', price: '800 zł', value: 'Premium Pack + (800 zł)' },
  { label: 'Gold Pack', price: '1500 zł', value: 'Gold Pack (1500 zł)' },
  { label: 'Indywidualny', price: 'Wycena', value: 'Projekt indywidualny' },
  { label: 'Kontakt bezpośredni', price: 'Pytanie', value: 'Kontakt bezpośredni' },
]

export const CONTACT_HIGHLIGHTS = [
  {
    id: 'response-time',
    eyebrow: 'Szybka odpowiedź',
    title: 'Zazwyczaj w ciągu 24 godzin w dni robocze',
    iconType: 'clock',
  },
  {
    id: 'no-obligation',
    eyebrow: '100% bez zobowiązań',
    title: 'Bezpłatna konsultacja i wycena projektu',
    iconType: 'check',
  },
]