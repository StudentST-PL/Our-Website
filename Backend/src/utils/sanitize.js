/**
 * Funkcje zabezpieczające dane wejściowe przed atakami XSS oraz Email Header Injection.
 * Usuwa znaki nowej linii (\r\n), tagi HTML (< >), atrybuty zdarzeń oraz escapuje znaki specjalne w szablonie maila.
 */

export function sanitizeInput(value) {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\r\n]/g, ' ') // Ochrona przed Email Header Injection
    .replace(/[<>]/g, '') // Ochrona przed tagami HTML / XSS
    .replace(/javascript:/gi, '') // Ochrona przed wstrzykiwaniem skryptów
    .replace(/on\w+=/gi, '') // Ochrona przed atrybutami zdarzeń (onclick, onerror)
    .replace(/\s+/g, ' ') // Redukcja wielokrotnych spacji
    .trim()
}

export function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}