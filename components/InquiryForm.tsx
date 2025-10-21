'use client'

import { FormEvent, useState } from 'react'

interface InquiryFormProps {
  serviceType: string
  onSuccess?: () => void
}

export default function InquiryForm({ serviceType, onSuccess }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Send to API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          interests: [serviceType],
          privacy: true,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send inquiry')
      }

      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', companyName: '', phone: '', message: '' })
        onSuccess?.()
      }, 2000)
    } catch (error) {
      alert(`Fehler: ${error instanceof Error ? error.message : 'Bitte versuchen Sie es später erneut.'}`)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12 animate-in fade-in duration-300">
        <div className="text-6xl mb-4 animate-bounce">✓</div>
        <h3 className="text-2xl font-bold text-primary mb-2">Anfrage erhalten!</h3>
        <p className="text-gray-600">
          Vielen Dank! Wir melden uns in Kürze bei Ihnen.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-gray-600 text-sm mb-6">
        Sie interessieren sich für: <strong>{serviceType}</strong>
      </p>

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
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          placeholder="Ihr Name"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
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
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            placeholder="email@beispiel.de"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
            Telefon
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
            placeholder="+ 49 ..."
          />
        </div>
      </div>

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
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          placeholder="Ihre Firma"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
          placeholder="Wie können wir Ihnen helfen?"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-gradient-to-r from-accent to-accent-turquoise hover:from-accent-turquoise hover:to-accent disabled:from-gray-400 disabled:to-gray-400 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:cursor-not-allowed hover:scale-105 transform"
      >
        {loading ? 'Wird versendet...' : 'Anfrage senden'}
      </button>
    </form>
  )
}
