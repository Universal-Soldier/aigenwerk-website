'use client'

import { useState } from 'react'
import Image from 'next/image'
import Modal from './Modal'
import InquiryForm from './InquiryForm'

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<number | null>(null)

  const services = [
    {
      id: 1,
      title: 'KI-Bereitschafts-Analyse',
      description: 'Wir analysieren Ihr Unternehmen und identifizieren konkrete Chancen für KI-Einsatz. Verstehen Sie, wo KI Ihnen am meisten nutzt.',
      icon: '📊',
      image: '/images/services-analysis.png',
      details: 'Durch eine gründliche Analyse Ihrer Prozesse identifizieren wir Bereiche, in denen KI konkrete Verbesserungen bringen kann. Sie erhalten einen klaren Überblick über potenzielle Einsparungen und ROI-Möglichkeiten.',
    },
    {
      id: 2,
      title: 'KI-Strategie-Sprint',
      description: 'In intensiven Workshops erarbeiten wir gemeinsam eine klare KI-Strategie speziell für Ihre Bedürfnisse und Ziele.',
      icon: '🎯',
      image: '/images/services-strategy.png',
      details: 'Unser Sprint-Format ermöglicht schnelle Ergebnisse. In 4-6 Wochen entwickeln wir mit Ihrem Team eine maßgeschneiderte Strategie mit klaren Meilensteinen und Ressourcenplanung.',
    },
    {
      id: 3,
      title: 'Implementierungs- und Begleitpaket',
      description: 'Von der Planung zur Umsetzung – wir begleiten Sie bei der Integration von KI in Ihre bestehenden Prozesse.',
      icon: '⚙️',
      image: '/images/services-implementation.png',
      details: 'Wir kümmern uns um die technische Integration, schulen Ihr Team und begleiten Sie durch die Change-Phase. Mit kontinuierlichem Support stellen wir sicher, dass die KI-Lösungen optimal funktionieren.',
    },
    {
      id: 4,
      title: 'Individuelle Workshops',
      description: 'Schulen Sie Ihr Team. Unsere Workshops machen KI verständlich – ohne technischen Jargon, praxisorientiert und actionable.',
      icon: '👥',
      image: '/images/services-workshop.png',
      details: 'Von Führungskräften bis zu Mitarbeitern: Wir bieten maßgeschneiderte Schulungen, die KI-Grundlagen verständlich machen und direkt in Ihren Business-Kontext passen.',
    },
  ]

  return (
    <section id="services" className="py-20 px-4 bg-background-light">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Unsere Leistungen
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Vier Kernservices, speziell entwickelt für die Anforderungen von KMU
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedService(service.id)}
              className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:translate-y-[-6px] border border-gray-100 hover:border-accent cursor-pointer text-left overflow-hidden relative flex flex-col"
            >
              {/* Image with overlay */}
              <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay for better text contrast */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent-turquoise/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-accent font-semibold group-hover:text-accent-warm transition-colors">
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
          isOpen={selectedService !== null}
          onClose={() => setSelectedService(null)}
          title={services.find((s) => s.id === selectedService)?.title || ''}
        >
          {selectedService && (
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-accent/5 to-accent-turquoise/5 p-8 rounded-xl border border-accent/10">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {services.find((s) => s.id === selectedService)?.details}
                </p>
              </div>

              <div className="text-center">
                <p className="text-gray-600 mb-6">Bereit, diesen Service kennenzulernen?</p>
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="inline-block px-8 py-4 bg-gradient-to-r from-accent to-accent-turquoise hover:from-accent-turquoise hover:to-accent text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 transform"
                >
                  Zur Anfrage →
                </a>
              </div>
            </div>
          )}
        </Modal>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Oder lieber direkt sprechen?
          </p>
          <a
            href="tel:+4917663422583"
            className="inline-block px-8 py-4 bg-gradient-to-r from-accent to-accent-turquoise hover:from-accent-turquoise hover:to-accent text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 transform"
          >
            +49 176 63422583 anrufen
          </a>
        </div>
      </div>
    </section>
  )
}
