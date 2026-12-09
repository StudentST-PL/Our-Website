/**
 * Konfiguracja transportera Nodemailer (SMTP Gmail, port 465 SSL).
 * Pobiera dane logowania oraz hasło aplikacji bezpośrednio ze zmiennych środowiskowych (.env).
 */

import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true, // true dla portu 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})