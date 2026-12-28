/**
 * Warstwa komunikacji z backendem — wysyła zwalidowane dane formularza metodą POST na endpoint /api/contact.
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function sendContactForm(formData) {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Wystąpił błąd podczas wysyłania wiadomości.')
  }

  return data
}