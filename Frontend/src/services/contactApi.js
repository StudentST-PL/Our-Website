/**
 * Warstwa komunikacji z backendem — wysyła zwalidowane dane formularza metodą POST na /api/contact.php.
 */
const SEND_ERROR = 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.'

export async function sendContactForm(formData) {
  let response
  let data
  try {
    response = await fetch('/api/contact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    data = await response.json()
  } catch {
    // Brak połączenia albo odpowiedź, która nie jest JSON-em
    throw new Error(SEND_ERROR)
  }

  if (!response.ok || !data?.message) {
    throw new Error(data?.error || SEND_ERROR)
  }

  return data
}
