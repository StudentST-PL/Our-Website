export const COOKIE_CONSENT_NAME = 'kgi360_cookie_consent';
export const COOKIE_CONSENT_VERSION = '1.0';
export const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 dni

export const DEFAULT_CONSENT_PREFERENCES = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export const OPTIONAL_COOKIE_PREFIXES = {
  analytics: ['_ga', '_gid', '_gat', '_clck', '_clsk'],
  marketing: ['_fbp', '_fbc', '_gcl_'],
};

export const COOKIE_CATEGORIES = [
  {
    id: 'necessary',
    title: 'Niezbędne',
    description:
      'Odpowiadają za podstawowe działanie strony oraz zapamiętanie Twojego wyboru dotyczącego plików cookies. Nie można ich wyłączyć.',
    required: true,
  },
  {
    id: 'analytics',
    title: 'Analityczne',
    description:
      'Pomagają nam zrozumieć, jak użytkownicy poruszają się po stronie (np. statystyki odwiedzin), aby poprawiać jej działanie i ofertę.',
    required: false,
  },
  {
    id: 'marketing',
    title: 'Marketingowe',
    description:
      'Służą do mierzenia skuteczności kampanii reklamowych oraz wyświetlania dopasowanych treści poza naszą stroną.',
    required: false,
  },
];

export const COOKIE_BANNER_COPY = {
  bannerAriaLabel: 'Informacja o plikach cookies',
  bannerTitle: 'Szanujemy Twoją prywatność',
  bannerDescription:
    'Korzystamy z niezbędnych plików cookies, aby strona działała poprawnie. Za Twoją zgodą możemy również uruchomić cookies analityczne i marketingowe. Decyzję możesz zmienić w dowolnym momencie w stopce strony.',
  acceptAllButton: 'Akceptuj wszystkie',
  rejectOptionalButton: 'Tylko niezbędne',
  customizeButton: 'Dostosuj',
  settingsTitle: 'Ustawienia plików cookies',
  settingsDescription:
    'Wybierz, na jakie kategorie plików cookies wyrażasz zgodę. Zmiany zaczną obowiązywać natychmiast po zapisaniu.',
  alwaysActiveLabel: 'Zawsze aktywne',
  savePreferencesButton: 'Zapisz wybór',
  closeSettingsAriaLabel: 'Zamknij ustawienia plików cookies',
  footerTriggerLabel: 'Ustawienia plików cookies',
};