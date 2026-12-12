/**
 * Dane o technologiach wykorzystywanych przez KGI360Tech.
 * Wyświetlane w interaktywnym pasku TechStackBar po kliknięciu w nazwę technologii.
 */
export const TECH_STACK = [
  {
    id: 'javascript',
    name: 'JavaScript',
    version: 'ES2023+ (Modern JS)',
    badge: 'Logika i interaktywność',
    accentColor: 'text-yellow-400',
    borderColor: 'border-yellow-500/30',
    description:
      'Fundament nowoczesnych aplikacji webowych. Odpowiada za płynną interakcję na stronie, walidację formularzy w czasie rzeczywistym, komunikację z serwerem (API) oraz dynamiczne animacje bez przeładowywania widoku.',
    highlights: [
      'Czysty, nowoczesny standard ES2023+ zapewniający wysoką wydajność',
      'Bezpieczna obsługa formularzy i walidacji po stronie przeglądarki oraz serwera (Node.js)',
      'Pełna kompatybilność ze wszystkimi nowoczesnymi przeglądarkami',
    ],
  },
  {
    id: 'react',
    name: 'React',
    version: 'React 18 / 19 + Vite',
    badge: 'Architektura interfejsu',
    accentColor: 'text-cyan-400',
    borderColor: 'border-cyan-500/30',
    description:
      'Biblioteka stworzona przez Meta, na której opierają się największe platformy internetowe. Pozwala nam budować strony jako zestaw szybkich, niezależnych komponentów, co gwarantuje błyskawiczne działanie i łatwą rozbudowę w przyszłości.',
    highlights: [
      'Błyskawiczne ładowanie i płynne przejścia między sekcjami (SPA / Vite)',
      'Modułowa budowa ułatwiająca późniejsze dodawanie nowych podstron i funkcji',
      'Wysoka stabilność i wsparcie najpopularniejszego ekosystemu frontendowego',
    ],
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    version: 'Tailwind CSS v4',
    badge: 'Design i responsywność',
    accentColor: 'text-blue-400',
    borderColor: 'border-blue-500/30',
    description:
      'Nowoczesny framework CSS typu utility-first, dzięki któremu projektujemy w 100% unikalne interfejsy bez ciężkich, gotowych szablonów. Pozwala precyzyjnie dopracować każdy detal wizualny, animacje oraz idealne dopasowanie do ekranów telefonów.',
    highlights: [
      'Perfekcyjna responsywność (RWD) na smartfonach, tabletach i monitorach 4K',
      'Minimalny rozmiar plików stylów przekładający się na świetne wyniki Google PageSpeed',
      'Spójny system kolorów, typografii i efektów wizualnych w całym projekcie',
    ],
  },
]