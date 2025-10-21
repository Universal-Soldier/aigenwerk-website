'use client'

import { useState } from 'react'
import Modal from './Modal'
import InquiryForm from './InquiryForm'
import AnimatedBubbles from './AnimatedBubbles'

export default function ROIExamplesSection() {
  const [selectedExample, setSelectedExample] = useState<number | null>(null)

  const examples = [
    {
      id: 1,
      scenario: 'Email-Marketing: Automatische Personalisierung',
      benefit: 'Höhere Öffnungsrate',
      roi: '+35% mehr Conversions',
      description: 'KI analysiert Kundendaten und personalisiert Emails automatisch – perfekter Betreff, richtiger Zeitpunkt, passender Inhalt.',
      context: 'Ihre Kunden erhalten E-Mails, die genau zu ihren Interessen und ihrem Verhalten passen. Das Ergebnis: Mehr Öffnungen, mehr Klicks, mehr Sales. KI macht das vollautomatisch, während Sie sich um andere Aufgaben kümmern.',
      icon: '📧',
      image: '/images/roi-email-marketing.png',
    },
    {
      id: 2,
      scenario: 'Buchhaltung: Automatische Rechnungsverarbeitung',
      benefit: 'Massive Zeitersparnis',
      roi: '30% weniger Zeitaufwand',
      description: 'Rechnungen werden automatisch verarbeitet, klassifiziert und in Ihr System eingegeben – ohne manuelle Eingabe.',
      context: 'Ihre Buchhaltung verbringt Stunden mit Dateneingabe? KI kann das in Sekunden tun. Und das bedeutet: Weniger Fehler, schnellere Verarbeitung, glücklichere Mitarbeiter.',
      icon: '📄',
      image: '/images/roi-accounting.png',
    },
    {
      id: 3,
      scenario: 'Kundenservice: Intelligente Chatbots',
      benefit: 'Rund-um-die-Uhr Support',
      roi: '50% weniger Support-Tickets',
      description: 'Ein KI-Chatbot beantwortet häufige Fragen sofort – Ihr Team kann sich auf komplexere Probleme konzentrieren.',
      context: 'Ihre Kunden können Fragen stellen, wann sie möchten – 24/7, ohne zu warten. Der Chatbot bearbeitet die einfachen Fragen automatisch, Ihr Team kümmert sich um die wichtigen Fälle. Win-Win.',
      icon: '💬',
      image: '/images/roi-customer-service.png',
    },
    {
      id: 4,
      scenario: 'Marketing: Intelligente Lead-Qualifizierung',
      benefit: 'Bessere Lead-Qualität',
      roi: '+45% höherer Abschlussrate',
      description: 'KI analysiert Leads und qualifiziert sie automatisch – Ihr Sales-Team konzentriert sich nur auf die beste Chancen.',
      context: 'KI analysiert, welche Leads am wahrscheinlichsten konvertieren. Ihr Sales-Team kann sich auf die heißesten Leads konzentrieren – statt Zeit mit Lead-Scoring zu verschwenden. Das ist smarter Verkauf.',
      icon: '🎯',
      image: '/images/roi-lead-qualification.png',
    },
  ]

  return (
    <section className="py-20 px-4 bg-background-light">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Praktische Beispiele
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sehen Sie konkrete Szenarien, wie KI Unternehmen wie Ihres voranbringt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {examples.map((example) => (
            <button
              key={example.id}
              onClick={() => setSelectedExample(example.id)}
              className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:translate-y-[-6px] border border-gray-100 hover:border-accent-warm cursor-pointer text-left overflow-hidden relative flex flex-col"
            >
              {/* Image with overlay */}
              <div className="relative h-48 bg-gradient-to-br from-accent-warm/10 to-accent-turquoise/10 overflow-hidden">
                <img
                  src={example.image}
                  alt={example.scenario}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay for better text contrast */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-warm/5 to-accent-turquoise/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent-warm transition-colors">
                    {example.scenario}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed flex-grow">
                    {example.description}
                  </p>

                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 font-medium">{example.benefit}</span>
                      <span className="text-accent-warm font-bold text-lg group-hover:text-accent transition-colors">
                        {example.roi}
                      </span>
                    </div>
                    <p className="text-accent font-semibold text-sm group-hover:text-accent-warm transition-colors">
                      Mehr erfahren →
                    </p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Modal */}
        <Modal
          isOpen={selectedExample !== null}
          onClose={() => setSelectedExample(null)}
          title={examples.find((e) => e.id === selectedExample)?.scenario || ''}
        >
          {selectedExample && (
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-accent-warm/5 to-accent-turquoise/5 p-8 rounded-xl border border-accent-warm/10">
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  {examples.find((e) => e.id === selectedExample)?.context}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Hauptvorteil</p>
                    <p className="text-xl font-bold text-primary">
                      {examples.find((e) => e.id === selectedExample)?.benefit}
                    </p>
                  </div>
                  <div className="bg-white/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold mb-2">Ergebnis</p>
                    <p className="text-xl font-bold text-accent-warm">
                      {examples.find((e) => e.id === selectedExample)?.roi}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-600 mb-6">Möchten Sie erfahren, wie das für Ihr Unternehmen aussehen könnte?</p>
                <a
                  href="#contact"
                  onClick={() => setSelectedExample(null)}
                  className="inline-block px-8 py-4 bg-gradient-to-r from-accent-warm to-accent-turquoise hover:from-accent-turquoise hover:to-accent-warm text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 transform"
                >
                  Anfrage stellen →
                </a>
              </div>
            </div>
          )}
        </Modal>

        {/* Summary Statistics with Animated Bubbles */}
        <div className="bg-gradient-to-br from-primary via-primary-light to-primary-light text-white rounded-3xl shadow-2xl overflow-hidden my-8">
          <AnimatedBubbles bubbleCount={12}>
            <div className="px-6 md:px-16 py-24">
              <div className="text-center mb-20">
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Was Unternehmen durch KI erreichen
                </h3>
                <div className="h-1 w-24 bg-accent mx-auto mt-6 rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                <div className="p-8 md:p-10 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/30 text-center transform hover:scale-105 hover:shadow-2xl">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6 animate-float">
                    30-50%
                  </div>
                  <p className="text-base md:text-lg font-semibold leading-relaxed">
                    Zeitersparnis bei Routineaufgaben
                  </p>
                </div>
                <div className="p-8 md:p-10 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/30 text-center transform hover:scale-105 hover:shadow-2xl">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent-turquoise mb-6 animate-float" style={{ animationDelay: '0.2s' }}>
                    2-3x
                  </div>
                  <p className="text-base md:text-lg font-semibold leading-relaxed">
                    Schnellere Entscheidungsfindung
                  </p>
                </div>
                <div className="p-8 md:p-10 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/30 text-center transform hover:scale-105 hover:shadow-2xl">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent-warm mb-6 animate-float" style={{ animationDelay: '0.4s' }}>
                    25-40%
                  </div>
                  <p className="text-base md:text-lg font-semibold leading-relaxed">
                    Höhere Conversion Rate
                  </p>
                </div>
                <div className="p-8 md:p-10 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/30 text-center transform hover:scale-105 hover:shadow-2xl">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6 animate-float" style={{ animationDelay: '0.6s' }}>
                    20-35%
                  </div>
                  <p className="text-base md:text-lg font-semibold leading-relaxed">
                    Kosteneinsparungen
                  </p>
                </div>
              </div>
            </div>
          </AnimatedBubbles>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4 text-lg">
            Erkunden Sie, wie KI Ihrem speziellen Unternehmen helfen kann
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-accent-warm to-accent hover:from-accent hover:to-accent-warm text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 transform"
          >
            Ihre Chance entdecken
          </a>
        </div>
      </div>
    </section>
  )
}
