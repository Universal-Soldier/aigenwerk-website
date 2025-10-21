import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'KI-Bereitschafts-Analyse',
      icon: '📊',
      description: 'Wir analysieren Ihr Unternehmen ganzheitlich und identifizieren konkrete Chancen für den KI-Einsatz.',
      details: [
        'Bestandsaufnahme: Wo sind Ihre größten Herausforderungen?',
        'Chancenanalyse: Wo kann KI Ihnen am meisten nutzen?',
        'Potenzialberechnung: Welche Ergebnisse sind realistisch?',
        'Roadmap: Ein klarer Plan für die nächsten Schritte.',
      ],
      duration: '2-3 Wochen',
      outcome: 'Detaillierter Analysebericht mit konkreten Empfehlungen',
    },
    {
      id: 2,
      title: 'KI-Strategie-Sprint',
      icon: '🎯',
      description: 'In intensiven Workshops erarbeiten wir gemeinsam eine maßgeschneiderte KI-Strategie für Ihr Unternehmen.',
      details: [
        'Workshop-Reihe mit Ihrem Team',
        'Klare Ziele und Meilensteine definieren',
        'Ressourcenplanung und Budgetierung',
        'Implementation Roadmap erstellen',
      ],
      duration: '4-6 Wochen',
      outcome: 'Handlungsorientierte KI-Strategie, bereit zur Umsetzung',
    },
    {
      id: 3,
      title: 'Implementierungs- und Begleitpaket',
      icon: '⚙️',
      description: 'Wir begleiten Sie von der Planung bis zur Umsetzung von KI-Lösungen in Ihrem Unternehmen.',
      details: [
        'Technische Integration in bestehende Systeme',
        'Change Management und Schulung des Teams',
        'Monitoring und Optimierung',
        'Support bei ersten Schritten und Herausforderungen',
      ],
      duration: 'Individuell (3-12 Monate)',
      outcome: 'Funktionierende KI-Lösungen, geschultes Team, gemessener ROI',
    },
    {
      id: 4,
      title: 'Individuelle Workshops',
      icon: '👥',
      description: 'Maßgeschneiderte Schulungen für Ihr Team – KI verständlich gemacht, ohne Jargon.',
      details: [
        'KI-Grundlagen für Führungskräfte',
        'Praktische Anwendungen von KI im Daily Business',
        'Datenschutz und ethische Fragen',
        'Hands-on: KI-Tools selbst nutzen und testen',
      ],
      duration: '1-2 Tage (anpassbar)',
      outcome: 'Geschultes, selbstbewusstes Team, bereit für KI-Integration',
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-primary-light text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Unsere Leistungen</h1>
            <p className="text-xl text-gray-200">
              Vier umfassende Services, speziell entwickelt für die KI-Transformation von KMU
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-6xl mx-auto space-y-16">
            {services.map((service, index) => (
              <div key={service.id} className="border-b border-gray-200 pb-16 last:border-b-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                  {/* Left: Description */}
                  <div>
                    <div className="text-6xl mb-6">{service.icon}</div>
                    <h2 className="text-4xl font-bold text-primary mb-4">{service.title}</h2>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-bold text-primary mb-3">Was ist enthalten?</h3>
                    <ul className="space-y-2 mb-8">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex gap-3 text-gray-700">
                          <span className="text-accent-warm font-bold">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Details Box */}
                  <div className="bg-background-light p-8 rounded-lg border-l-4 border-accent">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase">Dauer</p>
                        <p className="text-lg font-bold text-primary">{service.duration}</p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase">Was Sie erhalten</p>
                        <p className="text-lg font-bold text-primary">{service.outcome}</p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 font-semibold uppercase">Preis</p>
                        <p className="text-lg font-bold text-accent-warm">Auf Anfrage</p>
                        <p className="text-sm text-gray-600 mt-2">
                          Jedes Projekt ist individuell. Wir erstellen Ihnen gerne ein Angebot.
                        </p>
                      </div>

                      <Link
                        href="/#contact"
                        className="inline-block w-full text-center px-6 py-3 bg-accent hover:bg-accent-warm text-white font-bold rounded-lg transition-all duration-150 hover:scale-105"
                      >
                        Anfrage stellen
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Why These Services */}
          <div className="max-w-6xl mx-auto mt-20 p-12 bg-background-light rounded-lg">
            <h2 className="text-3xl font-bold text-primary mb-8">Warum diese vier Services?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Wir haben diese Services speziell für KMU entwickelt, weil jedes Unternehmen eine andere Ausgangslage hat. Ob Sie gerade mit KI anfangen oder bereits mittendrin stecken – wir haben den richtigen Service für Sie.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Für Anfänger</h3>
                <p className="text-gray-700">
                  Starten Sie mit der <strong>KI-Bereitschafts-Analyse</strong>, um zu verstehen, wo KI für Sie sinnvoll ist.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Mit Strategie</h3>
                <p className="text-gray-700">
                  Der <strong>KI-Strategie-Sprint</strong> gibt Ihrem Team Klarheit und einen klaren Fahrplan.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Mit Umsetzung</h3>
                <p className="text-gray-700">
                  Das <strong>Implementierungs- und Begleitpaket</strong> macht es real – mit vollständiger Unterstützung.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary mb-3">Mit Wissenstransfer</h3>
                <p className="text-gray-700">
                  <strong>Individuelle Workshops</strong> schulen Ihr Team, damit Sie KI selbstständig nutzen können.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="max-w-6xl mx-auto mt-12 text-center">
            <p className="text-xl text-gray-600 mb-6">
              Unsicher, welcher Service für Sie richtig ist?
            </p>
            <Link
              href="/#contact"
              className="inline-block px-8 py-4 bg-accent-warm hover:bg-accent text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-105"
            >
              Kostenlose Beratung anfragen
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
