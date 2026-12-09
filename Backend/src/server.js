/**
 * Główny serwer Express (port 5000) obsługujący endpoint POST /api/contact.
 * Zabezpieczony przez Helmet, CORS (tylko dla frontendu), limit payloadu (10kb) oraz rate-limit (max 3 wiadomości / 15 min z jednego IP).
 */

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { handleContactSubmission } from './controllers/contactController.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Nagłówki bezpieczeństwa HTTP
app.use(helmet())

// Pozwalamy tylko naszemu Frontendowi łączyć się z serwerem
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['POST'],
  })
)

// Limit rozmiaru przesyłanych danych (ochrona przed zalaniem pamięci)
app.use(express.json({ limit: '10kb' }))

// Limit wysyłania formularza: max 3 próby na 15 minut z jednego IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  message: {
    error: 'Wysłano zbyt wiele wiadomości. Odczekaj 15 minut przed kolejną próbą.',
  },
})

app.post('/api/contact', contactLimiter, handleContactSubmission)

app.listen(PORT, () => {
  console.log(`Serwer KGI360Tech działa na porcie ${PORT}`)
})


// Zbiór zablokowanych adresów IP (w pamięci serwera)
const blockedIps = new Set()

// Middleware sprawdzający, czy IP nie jest na czarnej liście
app.use((req, res, next) => {
  if (blockedIps.has(req.ip)) {
    return res.status(403).json({ error: 'Dostęp zablokowany.' })
  }
  next()
})

// Pułapka podana w robots.txt
app.get('/api/bot-trap', (req, res) => {
  blockedIps.add(req.ip)
  console.warn(`Złapano i zablokowano bota o IP: ${req.ip}`)
  return res.status(403).send('Forbidden')
})