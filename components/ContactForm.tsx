'use client'

import { FormEvent, useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    companySize: '',
    location: '',
    interests: [] as string[],
    message: '',
    privacy: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const companySizes = [
    '1-10 Mitarbeiter',
    '11-50 Mitarbeiter',
    '51-250 Mitarbeiter',
    '250+ Mitarbeiter',
  ]

  const interestOptions = [
    'KI-Strategie',
    'Automatisierung',
    'Chatbots',
    'Datenanalyse',
    'Schulung',
    'Anderes',
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      const interests = checked
        ? [...formData.interests, value]
        : formData.interests.filter((item) => item !== value)
      setFormData({ ...formData, interests })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  const handlePrivacyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, privacy: e.target.checked })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Client-side validation
    if (!formData.name || !formData.email || !formData.message || !formData.privacy) {
      alert('Bitte füllen Sie alle erforderlichen Felder aus.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('Bitte geben Sie eine gültige Email-Adresse ein.')
      return
    }

    setLoading(true)

    try {
      // Send to API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message')
      }

      // Success
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          companyName: '',
          companySize: '',
          location: '',
          interests: [],
          message: '',
          privacy: false,
        })
      }, 3000)
    } catch (error) {
      console.error('Form submission error:', error)
      alert(`Fehler beim Versenden: ${error instanceof Error ? error.message : 'Bitte versuchen Sie es später erneut.'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Kontakt aufnehmen
          </h2>
          <p className="text-xl text-gray-600">
            Wir melden uns innerhalb eines Werktages bei Ihnen
          </p>
        </div>

        {submitted ? (
          <div className="bg-accent-turquoise/10 border-l-4 border-accent-turquoise p-8 rounded-lg text-center">
            <div className="text-5xl mb-4">✓</div>
            <h3 className="text-2xl font-bold text-primary mb-2">Vielen Dank!</h3>
            <p className="text-gray-700">
              Ihre Nachricht wurde erfolgreich versendet. Wir melden uns in Kürze bei Ihnen.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="Ihr Name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="ihre.email@beispiel.de"
              />
            </div>

            {/* Company Name */}
            <div>
              <label htmlFor="companyName" className="block text-sm font-semibold text-primary mb-2">
                Firmenname
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="Ihre Firma"
              />
            </div>

            {/* Company Size */}
            <div>
              <label htmlFor="companySize" className="block text-sm font-semibold text-primary mb-2">
                Firmengröße
              </label>
              <select
                id="companySize"
                name="companySize"
                value={formData.companySize}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
              >
                <option value="">Wählen Sie eine Option</option>
                {companySizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-primary mb-2">
                Ort / Region
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="Stadt / Region"
              />
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-semibold text-primary mb-3">
                Interessen
              </label>
              <div className="space-y-2">
                {interestOptions.map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="checkbox"
                      value={option}
                      checked={formData.interests.includes(option)}
                      onChange={handleChange}
                      className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent"
                    />
                    <span className="ml-3 text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                Nachricht
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                placeholder="Erzählen Sie uns von Ihren KI-Anliegen..."
              ></textarea>
            </div>

            {/* Privacy Agreement */}
            <div className="bg-background-light p-4 rounded-lg">
              <label className="flex items-start cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.privacy}
                  onChange={handlePrivacyChange}
                  required
                  className="w-4 h-4 rounded border-gray-300 text-accent focus:ring-accent mt-1"
                />
                <span className="ml-3 text-sm text-gray-700">
                  Ich stimme der Speicherung und Verarbeitung meiner Daten gemäß der{' '}
                  <a href="/datenschutz" className="text-accent hover:text-accent-warm font-semibold">
                    Datenschutzerklärung
                  </a>{' '}
                  zu.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !formData.privacy}
              className="w-full px-8 py-4 bg-accent hover:bg-accent-warm disabled:bg-gray-400 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 disabled:cursor-not-allowed"
            >
              {loading ? 'Wird versendet...' : 'Nachricht senden'}
            </button>

            <p className="text-center text-sm text-gray-600">
              Oder rufen Sie uns direkt an:{' '}
              <a href="tel:+4917663422583" className="text-accent font-semibold hover:text-accent-warm">
                +49 176 63422583
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
