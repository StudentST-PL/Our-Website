import { jawsolarGallery, jawsolarMobileGallery } from './jawsolarGallery'

export const projects = [
  {
    id: '01',
    badge: 'Projekt wyróżniony',
    name: 'JAWSOLAR - FOTOWOLTAIKA I OZE',
    subtitle: 'Kompleksowa strona dla branży odnawialnych źródeł energii',
    description:
      'Zaprojektowaliśmy i wdrożyliśmy od zera firmową stronę internetową dla branży odnawialnych źródeł energii. Głównym celem było przejrzyste zaprezentowanie oferty oraz uproszczenie kontaktu z doradcą.',
    domain: 'https://jawsolar.pl/',
    gallery: jawsolarGallery,
    mobileGallery: jawsolarMobileGallery,
    tags: ['Projekt UI/UX', 'React', 'JavaScript', 'Tailwind CSS', 'Optymalizacja SEO'],
    metrics: [
      {
        title: '100% RWD',
        subtitle: 'Pełne dopasowanie do telefonów i tabletów',
      },
      {
        title: '< 1.2s',
        subtitle: 'Błyskawiczny czas ładowania strony głównej',
      },
      {
        title: 'Indywidualny projekt',
        subtitle: 'Zero gotowych szablonów z internetu',
      },
    ],
    featured: true,
  },
  {
    id: '02',
    name: 'Projekt_2',
    domain: '',
    featured: false,
  },
  {
    id: '03',
    name: 'Projekt3',
    domain: '',
    featured: false,
  },
  {
    id: '04',
    name: 'Projekt 4',
    domain: '',
    featured: false,
  },
]