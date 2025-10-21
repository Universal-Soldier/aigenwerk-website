import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Impressum() {
  return (
    <>
      <Header />
      <main className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">Impressum</h1>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Angaben gemäß § 5 TMG</h2>
              <p>[Placeholder: Unternehmensname, Adresse, Kontaktdaten werden hier eingefügt]</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Vertreter</h2>
              <p>[Placeholder: Vertreter des Unternehmens]</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Kontakt</h2>
              <p>
                Telefon: <a href="tel:+4917663422583" className="text-accent hover:text-accent-warm">+49 176 63422583</a><br />
                E-Mail: <a href="mailto:info@aigenwerk.com" className="text-accent hover:text-accent-warm">info@aigenwerk.com</a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 des TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Urheberrecht</h2>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des Autors oder Schöpfers.
              </p>
            </div>

            <div className="bg-background-light p-6 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Hinweis:</strong> Dies ist ein Platzhalter-Impressum. Bitte ersetzen Sie die Platzhalter durch Ihre tatsächlichen Daten und lassen Sie sich von einem Rechtsanwalt beraten.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
