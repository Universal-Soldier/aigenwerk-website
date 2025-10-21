'use client'

import { useState } from 'react'

export default function AIBasicsSection() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0)

  const faqs = [
    {
      id: 1,
      question: 'Was bedeutet KI?',
      answer: 'KI steht für "Künstliche Intelligenz". Einfach gesagt: Es sind Computersysteme, die aus Daten lernen und Aufgaben automatisieren können – ähnlich wie ein Mensch lernt, nur viel schneller. KI kann Muster erkennen, Entscheidungen treffen und repetitive Arbeiten übernehmen.',
    },
    {
      id: 2,
      question: 'Wo wird KI heute schon eingesetzt?',
      answer: 'KI ist bereits überall: Chatbots, die Kundenfragen beantworten • E-Mail-Filter, die Spam erkennen • Empfehlungen bei Online-Shops • Spracherkennung auf Ihrem Handy • Automatisierte Buchhalter • Bilderkennungssysteme. Viele dieser Technologien nutzen Sie bereits täglich – ohne es zu bemerken.',
    },
    {
      id: 3,
      question: 'Wie kann mein Unternehmen von KI profitieren?',
      answer: 'KI kann Ihrem Unternehmen helfen durch: Automatisierung repetitiver Aufgaben (z.B. Rechnungsbearbeitung) • Schnellere Entscheidungsfindung durch bessere Datenanalyse • Verbesserung des Kundenservice mit intelligenten Chatbots • Präzisere Marketingkampagnen durch Dateneinblicke • Weniger manuelle Arbeit = mehr Zeit für wichtige Aufgaben.',
    },
    {
      id: 4,
      question: 'Ist KI sicher und datenschutzkonform?',
      answer: 'Ja, wenn richtig implementiert. KI muss den Datenschutz respektieren (GDPR, etc.). Wir stellen sicher, dass Ihre Daten geschützt bleiben und KI ethisch eingesetzt wird. Transparenz und Sicherheit sind für uns zentral.',
    },
    {
      id: 5,
      question: 'Muss ich Programmierer sein, um KI zu nutzen?',
      answer: 'Nein, überhaupt nicht! Moderne KI-Tools sind benutzerfreundlich und erfordern kein technisches Wissen. Genau das ist unsere Stärke: Wir machen KI zugänglich für KMU wie Ihres.',
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Für Einsteiger
          </h2>
          <p className="text-xl text-gray-600">
            Alles, was Sie über KI wissen müssen – verständlich und praktisch erklärt
          </p>
        </div>

        {/* Intro Section with Image */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden order-2 md:order-1">
            <img
              src="/images/ai-basics-1.png"
              alt="AI Basics"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="p-8 bg-background-light rounded-lg border border-accent-turquoise border-l-4 order-1 md:order-2">
            <h3 className="text-2xl font-bold text-primary mb-4">Was ist KI und wie hilft sie meinem Unternehmen?</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Künstliche Intelligenz klingt kompliziert, ist aber eigentlich ganz einfach: KI sind intelligente Systeme, die lernen, Muster erkennen und Aufgaben automatisieren können. Das Ziel? Ihrem Unternehmen Zeit sparen, bessere Entscheidungen treffen und Kosten senken.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Keine Angst vor komplizierter Technik. Wir zeigen Ihnen, wie KI konkret in Ihrem Alltag hilft – ohne unnötige Fachjargon.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-accent transition-colors"
            >
              <button
                onClick={() => setOpenAccordion(openAccordion === faq.id ? null : faq.id)}
                className="w-full p-6 text-left bg-white hover:bg-background-light transition-colors flex justify-between items-center"
              >
                <span className="text-lg font-semibold text-primary">{faq.question}</span>
                <span
                  className={`text-accent text-2xl transition-transform duration-300 ${
                    openAccordion === faq.id ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>
              {openAccordion === faq.id && (
                <div className="p-6 bg-background-light border-t border-gray-200 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Noch Fragen? Oder bereit für die nächsten Schritte?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-accent hover:bg-accent-warm text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-105"
          >
            Kostenlose Erstberatung buchen
          </a>
        </div>
      </div>
    </section>
  )
}
