import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Datenschutz() {
  return (
    <>
      <Header />
      <main className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">Datenschutzerklärung</h1>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">1. Datenschutz auf einen Blick</h2>
              <p>
                Die folgenden Informationen geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten geschieht, wenn Sie diese Website besuchen.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">2. Allgemeine Hinweise</h2>
              <p>
                Die nachfolgenden Informationen sollten Ihnen helfen, die Erhebung, Verarbeitung und Nutzung Ihrer personenbezogenen Daten zu verstehen und die von uns getroffenen Sicherheitsmaßnahmen nachzuvollziehen.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">3. Wer ist verantwortlich für die Datenerfassung?</h2>
              <p>
                [Placeholder: Verantwortliche Person/Stelle für Datenschutz]
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">4. Ihre Rechte</h2>
              <p>Sie haben das Recht auf:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Auskunft über die zu Ihrer Person gespeicherten Daten</li>
                <li>Berichtigung unrichtiger Daten</li>
                <li>Löschung Ihrer Daten</li>
                <li>Einschränkung der Verarbeitung</li>
                <li>Widerspruch gegen die Verarbeitung</li>
                <li>Datenübertragbarkeit</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">5. Speicherung von Daten</h2>
              <p>
                Ihre Kontaktdaten werden nur zur Bearbeitung Ihrer Anfrage und zur zukünftigen Kommunikation gespeichert. Eine Weitergabe an Dritte erfolgt nicht ohne Ihre explizite Zustimmung.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">6. Kontakt zum Datenschutzbeauftragten</h2>
              <p>
                Bei Fragen zum Datenschutz können Sie uns unter folgenden Kontaktdaten erreichen:
              </p>
              <p>
                E-Mail: <a href="mailto:info@aigenwerk.com" className="text-accent hover:text-accent-warm">info@aigenwerk.com</a><br />
                Telefon: <a href="tel:+4917663422583" className="text-accent hover:text-accent-warm">+49 176 63422583</a>
              </p>
            </div>

            <div className="bg-background-light p-6 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Hinweis:</strong> Dies ist eine Platzhalter-Datenschutzerklärung. Bitte lassen Sie sich von einem Datenschutzbeauftragten beraten und erstellen Sie eine vollständige, maßgeschneiderte Datenschutzerklärung gemäß GDPR und deutschem Datenschutzrecht.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
