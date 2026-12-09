/**
 * PLIK: src/services/contactApi.js
 *
 * DO CZEGO SŁUŻY:
 * Ten plik jest "łącznikiem" między naszym Frontendem (formularzem w ContactSection.jsx)
 * a naszym przyszłym Backendem (serwerem Node.js + Express + Nodemailer).
 *
 * JAK TO BĘDZIE DZIAŁAĆ W PRZYSZŁOŚCI:
 * 1. Użytkownik klika "Wyślij wiadomość" w formularzu na stronie.
 * 2. Hook useContactForm.js wywołuje funkcję sendContactForm(formData) z tego pliku.
 * 3. Ta funkcja wysyła dane (imię/firmę, e-mail, opis projektu) żądaniem POST
 *    na nasz serwer (np. http://localhost:5000/api/contact).
 * 4. Backend odbiera te dane i za pomocą biblioteki Nodemailer wysyła gotowego maila
 *    na naszą skrzynkę kontakt@kgi360tech.pl, a tutaj zwraca status sukcesu lub błędu.
 *
 * ZASADA CZYSTEGO KODU:
 * Dzięki trzymaniu zapytań sieciowych (fetch / axios) tutaj, komponent ContactSection.jsx
 * odpowiada wyłącznie za wygląd formularza i nie musi wiedzieć, pod jaki adres URL lecą dane.
 */

