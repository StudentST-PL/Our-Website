/**
 * Zrzuty strony JAWSOLAR do galerii na górze strony.
 * Kolejność w tablicy = kolejność slajdów.
 * Wersja mobilna to pliki o tych samych nazwach w podfolderze mobile.
 */
const DIR = '/images/projects/jawsolar'
const LIGHT = 'Jasny motyw'
const DARK = 'Ciemny motyw'

export const jawsolarGallery = [
  {
    src: `${DIR}/stronaGlownaWhite.webp`,
    title: 'Strona główna',
    tag: LIGHT,
    description:
      'Duży nagłówek, lista usług i zdjęcia z montaży. Dwa przyciski prowadzą do kontaktu i realizacji.',
  },
  {
    src: `${DIR}/stronaGlownaBlack.webp`,
    title: 'Strona główna',
    tag: DARK,
    description:
      'Ta sama strona w ciemnych kolorach. Motyw zmienia się przyciskiem w menu.',
  },
  {
    src: `${DIR}/naszeUslugiWhite.webp`,
    title: 'Nasze usługi',
    tag: LIGHT,
    description: 'Sześć usług firmy w prostych kafelkach z ikonami.',
    mobileDescription:
      'Kafelki usług ułożone jeden pod drugim, wygodne do klikania palcem.',
  },
  {
    src: `${DIR}/naszeUslugiBlack.webp`,
    title: 'Nasze usługi',
    tag: DARK,
    description: 'Kafelki usług w ciemnej wersji z jasnoniebieskimi ikonami.',
  },
  {
    src: `${DIR}/rozwiniecieNaszeUslugi.webp`,
    title: 'Szczegóły usługi',
    tag: 'Okno po kliknięciu',
    description:
      'Po kliknięciu w usługę otwiera się okno z opisem, zaletami i przyciskiem do darmowej wyceny.',
  },
  {
    src: `${DIR}/naszeRealizacjeWhite.webp`,
    title: 'Realizacje',
    tag: LIGHT,
    description:
      'Wykonane montaże ze zdjęciami i krótkim opisem. Można je filtrować według rodzaju usługi.',
  },
  {
    src: `${DIR}/naszeRealizacjeBlack.webp`,
    title: 'Realizacje',
    tag: DARK,
    description: 'Lista montaży i filtry w ciemnej wersji.',
  },
  {
    src: `${DIR}/rozwiniecieNaszeRealizacje.webp`,
    title: 'Szczegóły realizacji',
    tag: 'Okno po kliknięciu',
    description:
      'Po kliknięciu w realizację widać galerię zdjęć, opis montażu i przycisk do zapytania o podobny.',
  },
  {
    src: `${DIR}/contactWhite.webp`,
    title: 'Kontakt',
    tag: LIGHT,
    description:
      'Formularz kontaktowy, a obok telefon, e-mail, mapa Google i link do Facebooka.',
    mobileDescription:
      'Prosty formularz kontaktowy dopasowany do ekranu telefonu.',
  },
  {
    src: `${DIR}/contactBlack.webp`,
    title: 'Kontakt',
    tag: DARK,
    description: 'Formularz i dane kontaktowe w ciemnej wersji.',
    mobileDescription: 'Formularz na telefonie w ciemnej wersji.',
  },
  {
    src: `${DIR}/opinieWhite.webp`,
    title: 'Opinie',
    tag: LIGHT,
    description: 'Opinie klientów z wizytówki Google z oceną w gwiazdkach.',
  },
  {
    src: `${DIR}/opinieBlack.webp`,
    title: 'Opinie',
    tag: DARK,
    description: 'Opinie klientów w ciemnej wersji.',
  },
  {
    src: `${DIR}/stopkaWhite.webp`,
    title: 'Stopka',
    tag: LIGHT,
    description:
      'Dane firmy, kontakt, polityka prywatności i ustawienia cookies w jednym miejscu.',
  },
  {
    src: `${DIR}/stopkaBlack.webp`,
    title: 'Stopka',
    tag: DARK,
    description: 'Stopka w ciemnej wersji.',
  },
]

export const jawsolarMobileGallery = jawsolarGallery.map((slide) => ({
  ...slide,
  src: slide.src.replace(DIR, `${DIR}/mobile`),
  description: slide.mobileDescription ?? slide.description,
}))
