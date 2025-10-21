import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-primary-light text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Über Aigenwerk</h1>
            <p className="text-xl text-gray-200">
              Wir bringen Künstliche Intelligenz in kleine und mittlere Unternehmen – praktisch, verständlich, erfolgreich.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8">Unsere Mission</h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">Warum Aigenwerk?</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Künstliche Intelligenz ist nicht nur für große Konzerne. Kleine und mittlere Unternehmen (KMU) können von KI genauso profitieren – müssen es aber nicht kompliziert machen.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Aigenwerk wurde gegründet, um die Lücke zu schließen: Wir bringen KI-Expertise direkt zu Ihnen – ohne Jargon, ohne Umschweife, nur praktische Lösungen, die funktionieren.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">Unsere Philosophie</h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex gap-4">
                    <span className="text-accent text-2xl font-bold">✓</span>
                    <span>
                      <strong>Verständlich:</strong> KI ist komplex, aber wir erklären es einfach. Keine technischen Spielereien – nur das, was Ihrem Unternehmen nutzt.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-2xl font-bold">✓</span>
                    <span>
                      <strong>Praktisch:</strong> Wir konzentrieren uns auf echte Probleme Ihres Unternehmens – und auf messbare Ergebnisse.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-2xl font-bold">✓</span>
                    <span>
                      <strong>Vertrauenswürdig:</strong> Transparenz und Datenschutz sind für uns keine Nebensache – sie sind zentral.
                    </span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-accent text-2xl font-bold">✓</span>
                    <span>
                      <strong>Partnerschaftlich:</strong> Wir arbeiten mit Ihnen, nicht für Sie. Ihr Erfolg ist unser Erfolg.
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">Unser Team</h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  [Placeholder: Persönliche Vorstellung, Expertise, Erfahrung. Wird in Kürze aktualisiert.]
                </p>
              </div>

              <div className="bg-background-light p-8 rounded-lg border-l-4 border-accent-warm">
                <h3 className="text-2xl font-bold text-primary mb-4">Warum Sie mit uns arbeiten sollten</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                  <li>✓ Spezialisiert auf KMU – nicht auf große Konzerne</li>
                  <li>✓ Schnelle Ergebnisse, schneller ROI</li>
                  <li>✓ Verständliche Erklärungen statt Fachjargon</li>
                  <li>✓ Individuell auf Ihre Bedürfnisse zugeschnitten</li>
                  <li>✓ Längerfristige Partnerschaft, kein One-Shot-Projekt</li>
                  <li>✓ Fokus auf nachhaltigen Erfolg</li>
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <p className="text-xl text-gray-600 mb-6">
                Bereit, KI für Ihr Unternehmen zu nutzen?
              </p>
              <Link
                href="/#contact"
                className="inline-block px-8 py-4 bg-accent hover:bg-accent-warm text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-105"
              >
                Kostenlose Beratung anfragen
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
