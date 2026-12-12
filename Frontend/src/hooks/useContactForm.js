/**
- Custom hook zarządzający stanem formularza kontaktowego, walidacją na żywo (onBlur/onChange),
- podpowiedziami literówek w e-mailu oraz pomiarem czasu wypełniania (time-trap).
 */

import { useState, useRef } from 'react'
import {
  sanitizeText,
  validateField,
  validateContactForm,
  getEmailSuggestion,
} from '../utils/validators'
import { sendContactForm } from '../pages/services/contactApi'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  packageType: '',
  message: '',
  consent: false,
  website: '', // ukryte pole pułapka na boty
}

export function useContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  // Zapisujemy czas załadowania formularza (ochrona Time-trap przed botami)
  const formLoadedAtRef = useRef(Date.now())

  const emailSuggestion = getEmailSuggestion(values.email)

  function handleChange(e) {
    const { name, type, checked, value } = e.target
    const nextValue = type === 'checkbox' ? checked : sanitizeText(value)

    const updatedValues = {
      ...values,
      [name]: nextValue,
    }

    setValues(updatedValues)

    // Jeśli pole było już dotknięte i miało błąd, aktualizujemy walidację na żywo
    if (touched[name] || errors[name]) {
      const fieldError = validateField(name, updatedValues)
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError,
      }))
    }
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))

    const fieldError = validateField(name, values)
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }))
  }

  function applyEmailSuggestion() {
    if (!emailSuggestion) return
    const updatedValues = { ...values, email: emailSuggestion }
    setValues(updatedValues)
    setErrors((prev) => ({
      ...prev,
      email: validateField('email', updatedValues),
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitStatus(null)

    const validationErrors = validateContactForm(values)
    setErrors(validationErrors)
    setTouched({
      packageType: true,
      name: true,
      email: true,
      phone: true,
      message: true,
      consent: true,
    })

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      const payload = {
        ...values,
        formLoadedAt: formLoadedAtRef.current,
      }
      const result = await sendContactForm(payload)
      setSubmitStatus({ type: 'success', text: result.message })
      setValues(initialValues)
      setErrors({})
      setTouched({})
      formLoadedAtRef.current = Date.now()
    } catch (err) {
      setSubmitStatus({ type: 'error', text: err.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    errors,
    isSubmitting,
    submitStatus,
    emailSuggestion,
    handleChange,
    handleBlur,
    applyEmailSuggestion,
    handleSubmit,
  }
}