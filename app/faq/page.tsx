import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import FAQAccordion from '@/components/FAQAccordion'

export default function FAQ() {
  const faqs = [
    // KI Grundlagen
    {
      category: 'KI Grundlagen',
      questions: [
        {
          id: 1,
          question: 'Was bedeutet KI (Künstliche Intelligenz)?',
          answer: 'KI steht für Künstliche Intelligenz. Es beschreibt Computersysteme, die aus Daten lernen und Aufgaben eigenständig lösen können. KI kann Muster erkennen, Vorhersagen treffen und automatisiert arbeiten – ähnlich wie menschliches Denken, nur schneller.',
        },
        {
          id: 2,
          question: 'Wie unterscheidet sich KI von maschinellem Lernen?',
          answer: 'KI ist der übergeordnete Begriff für intelligente Systeme. Maschinelles Lernen (ML) ist eine Teilmenge davon: ML-Systeme lernen aus Daten, ohne explizit programmiert zu werden. Wenn ein System beispielsweise Spam-E-Mails erkennt, nutzt es maschinelles Lernen.',
        },
        {
          id: 3,
          question: 'Was ist ChatGPT und wie funktioniert es?',
          answer: 'ChatGPT ist ein KI-Sprachmodell, das mit riesigen Mengen an Textdaten trainiert wurde. Es kann Fragen beantworten, Texte schreiben und Konversationen führen. Es funktioniert, indem es Muster in den Trainingsdaten erkennt und basierend darauf die wahrscheinlichsten nächsten Worte vorhersagt.',
        },
        {
          id: 4,
          question: 'Kann KI vollständig autonom arbeiten oder braucht sie menschliche Überwachung?',
          answer: 'Das hängt vom Anwendungsfall ab. Einige KI-Systeme funktionieren vollständig autonom (z.B. Empfehlungsalgorithmen). Andere brauchen menschliche Überwachung und Überprüfung – besonders bei kritischen Entscheidungen. Best Practice ist eine Kombination: KI macht die schwere Arbeit, Menschen überprüfen und kontrollieren.',
        },
        {
          id: 5,
          question: 'Wie sicher ist KI? Kann man ihr vertrauen?',
          answer: 'KI ist so sicher wie ihre Implementierung. Moderne KI-Systeme von etablierten Anbietern sind sicher und gut getestet. Aber wie bei jeder Technologie gibt es Risiken, wenn KI schlecht implementiert wird. Wir stellen sicher, dass Ihre KI-Lösungen robust, transparent und überprüfbar sind.',
        },
      ],
    },
    // Praktische Anwendungen für KMU
    {
      category: 'Praktische Anwendungen für KMU',
      questions: [
        {
          id: 6,
          question: 'In welchen Bereichen meines Unternehmens kann KI helfen?',
          answer: 'KI kann in vielen Bereichen helfen: Kundenservice (Chatbots), Marketing (Personalisierung, Lead-Scoring), Verkauf (Vorhersagen), Buchhaltung (Automatisierung), Analyse (Entscheidungsfindung). Der beste Weg, um herauszufinden, wo KI für Sie sinnvoll ist, ist unsere KI-Bereitschafts-Analyse.',
        },
        {
          id: 7,
          question: 'Können KI-Chatbots wirklich Kundenfragen beantworten?',
          answer: 'Ja, moderne KI-Chatbots können viele häufig gestellte Fragen automatisch beantworten. Sie sparen Zeit und geben 24/7 Unterstützung. Bei komplexeren Fragen leiten sie an menschliche Mitarbeiter weiter. Das Ergebnis: Schnellere Antworten für einfache Fragen, mehr Zeit für Ihr Team für wichtige Aufgaben.',
        },
        {
          id: 8,
          question: 'Wie kann KI mein Marketing verbessern?',
          answer: 'KI kann Ihr Marketing auf vielen Ebenen verbessern: Personalisierte E-Mail-Kampagnen, besseres Lead-Scoring (wer wird wahrscheinlich kaufen), automatisierte Angebote, Vorhersagen über Kundenverhalten. Das Resultat: Höhere Conversion-Raten, weniger verschwendete Marketing-Budget, bessere ROI.',
        },
        {
          id: 9,
          question: 'Kann KI mir helfen, schneller bessere Entscheidungen zu treffen?',
          answer: 'Absolut. KI kann riesige Mengen an Daten analysieren und Ihnen Insights geben, die Menschen übersehen würden. Sie können basierend auf Daten entscheiden, nicht nur auf Intuition. Das führt zu besseren, schnelleren Entscheidungen mit weniger Fehlerquote.',
        },
        {
          id: 10,
          question: 'Muss ich ein Technologie-Unternehmen sein, um von KI zu profitieren?',
          answer: 'Nein, absolut nicht. KI-Tools sind heute so benutzerfreundlich, dass jedes Unternehmen davon profitieren kann – egal ob Restaurant, Handwerksbetrieb, Fitnessstudio oder Consulting-Firma. Das Wichtigste ist, die richtige Lösung für Ihre Branche zu finden. Genau da helfen wir.',
        },
      ],
    },
    // Implementierung & Kosten
    {
      category: 'Implementierung & Kosten',
      questions: [
        {
          id: 11,
          question: 'Wie lange dauert es, KI in meinem Unternehmen zu implementieren?',
          answer: 'Das variiert stark je nach Umfang. Einfache Chatbots können in Wochen live gehen. Komplexere Systeme dauern länger. In unserem KI-Strategie-Sprint erarbeiten wir in 4-6 Wochen einen klaren Plan mit Meilensteinen. Mit unserem Implementierungs-Paket kümmern wir uns um alles von der Planung bis zum Go-Live.',
        },
        {
          id: 12,
          question: 'Was kostet KI-Implementierung?',
          answer: 'Die Kosten hängen von der Komplexität ab. Kleine Lösungen (z.B. ein einfacher Chatbot) können schon günstig sein. Größere Implementierungen kosten mehr, aber rechnen sich schnell durch Zeit- und Kostenersparnisse. Wir erstellen Ihnen gerne ein individuelles Angebot basierend auf Ihren Zielen.',
        },
        {
          id: 13,
          question: 'Was ist der ROI (Return on Investment) von KI?',
          answer: 'KI amortisiert sich oft schnell. Typischerweise sparen Unternehmen durch KI 30-50% bei Routineaufgaben, erzielen 25-40% höhere Conversion-Raten und senken Kosten um 20-35%. Bei vielen KMU rentiert sich die KI-Investition innerhalb von 6-12 Monaten.',
        },
        {
          id: 14,
          question: 'Kann ich KI schrittweise einführen oder muss es ein großes Projekt sein?',
          answer: 'Beides ist möglich. Wir empfehlen oft, klein anzufangen – z.B. mit einem Pilot-Projekt – und dann zu skalieren. Das minimiert Risiken und zeigt schnelle Ergebnisse. So sehen Sie den Wert und können dann mit mehr Vertrauen weiter ausbauen.',
        },
        {
          id: 15,
          question: 'Brauche ich neue Hardware/Infrastruktur für KI?',
          answer: 'Nein, in den meisten Fällen nicht. Moderne Cloud-basierte KI-Lösungen funktionieren mit Ihrer bestehenden IT-Infrastruktur. Nur bei speziellen Use-Cases (z.B. Video-Verarbeitung) braucht es manchmal zusätzliche Power. Wir beurteilen das für Ihren spezifischen Fall.',
        },
      ],
    },
    // Sicherheit & Datenschutz
    {
      category: 'Sicherheit & Datenschutz',
      questions: [
        {
          id: 16,
          question: 'Wie sicher sind meine Daten bei KI-Systemen?',
          answer: 'Datensicherheit ist nicht verhandelbar. Alle modernen KI-Systeme nutzen Verschlüsselung und entsprechen hohen Sicherheitsstandards. Wir stellen sicher, dass Ihre Daten geschützt sind und nicht an Dritte weitergegeben werden – es sei denn, Sie geben explizit Zustimmung.',
        },
        {
          id: 17,
          question: 'Ist KI GDPR-konform (Datenschutz)?',
          answer: 'Ja, KI kann GDPR-konform sein. Das Wichtigste ist die richtige Implementierung: transparente Datenverwertung, Benutzerrechte respektieren, Daten angemessen schützen. Wir stellen sicher, dass jede KI-Lösung, die wir implementieren, alle datenschutztechnischen Anforderungen erfüllt.',
        },
        {
          id: 18,
          question: 'Wer hat Zugriff auf meine Daten in KI-Systemen?',
          answer: 'Sie kontrollieren das. In einer gut implementierten KI-Lösung haben nur autorisierte Personen aus Ihrem Unternehmen Zugriff. Cloud-Anbieter haben Zugriff auf verschlüsselte Daten, können diese aber nicht lesen. Wir konfigurieren alles, um maximale Kontrolle und Sicherheit zu bieten.',
        },
        {
          id: 19,
          question: 'Kann KI mich abhängig von externen Dienstleistern machen?',
          answer: 'Das kommt auf die Lösung an. Cloud-basierte KI-Tools erfordern eine Online-Verbindung. Aber: Sie behalten volle Kontrolle über Ihre Daten. Wenn Sie einen Dienstleister wechseln wollen, können Sie Ihre Daten mitnehmen. Wir orientieren uns an Open Standards und Unabhängigkeit.',
        },
        {
          id: 20,
          question: 'Wie wird KI überwacht, um Fehler oder Bias zu verhindern?',
          answer: 'Überwachung ist kritisch. KI-Systeme sollten regelmäßig überprüft werden – auf Genauigkeit, Bias (Vorurteile) und unerwartete Ergebnisse. Wir implementieren Monitoring, Reporting und regelmäßige Audits. So stellen wir sicher, dass Ihre KI fair und genau bleibt.',
        },
      ],
    },
    // Bedenken & Mythen
    {
      category: 'Bedenken & Mythen',
      questions: [
        {
          id: 21,
          question: 'Wird KI meine Mitarbeiter ersetzen?',
          answer: 'KI ersetzt keine Menschen – sie macht Menschen produktiver. KI übernimmt Routine-Aufgaben, damit Ihre Mitarbeiter sich auf höherwertige Arbeit konzentrieren können. Historisch hat Technologie immer neue Jobs erschaffen, auch wenn alte verschwinden. Mit KI ist es das Gleiche.',
        },
        {
          id: 22,
          question: 'Ist KI nur für große Unternehmen geeignet?',
          answer: 'Nein. Gerade KMU können schnell und flexibel KI einführen. Große Konzerne haben lange Entscheidungswege. Sie als KMU können zuerst experimentieren, schnell lernen und erste-Mover-Vorteile nutzen. Das ist einer der großen Chancen für kleinere Unternehmen.',
        },
        {
          id: 23,
          question: 'Brauche ich einen Data Scientist, um KI zu nutzen?',
          answer: 'Für einfache KI-Lösungen nicht. Moderne No-Code und Low-Code KI-Tools ermöglichen es jedem, KI einzusetzen. Für komplexere Projekte helfen spezialisierte Experten. Aber: Sie brauchen keinen Data Scientist in Ihrem Unternehmen – Sie können das outsourcen.',
        },
        {
          id: 24,
          question: 'Wird KI meine Geschäftsprozesse zu kompliziert machen?',
          answer: 'Das Gegenteil! KI macht Prozesse einfacher. Statt manuelle Routinearbeit, automatisiert KI. Statt langsame Entscheidungen, gibt KI schnelle Insights. Wenn KI richtig implementiert ist, spart sie Zeit und macht Arbeit einfacher – nicht schwerer.',
        },
        {
          id: 25,
          question: 'Was passiert, wenn die KI macht, was ich nicht will?',
          answer: 'Darum geht es bei guter Implementierung: Die KI tut exakt, was SIE wollen. Wir definieren klare Parameter, setzen Grenzen und überwachen regelmäßig. Sie haben immer die Kontrolle. KI ist ein Tool – wie ein Auto. Sie fahren – die KI hilft nur bei repetitiven Teilen.',
        },
      ],
    },
    // Nächste Schritte
    {
      category: 'Nächste Schritte',
      questions: [
        {
          id: 26,
          question: 'Wie beginne ich mit KI in meinem Unternehmen?',
          answer: 'Der erste Schritt ist einfach: sprechen Sie mit uns. Kostenlose Erstberatung, wir verstehen Ihr Unternehmen und identifizieren Chancen. Dann bieten wir unsere KI-Bereitschafts-Analyse an. Nach dieser Analyse sehen Sie klar, wo KI für Sie sinnvoll ist – und wie.',
        },
        {
          id: 27,
          question: 'Was ist die KI-Bereitschafts-Analyse?',
          answer: 'Eine gründliche Analyse Ihres Unternehmens. Wir schauen sich Ihre Prozesse, Daten und Ziele an. Wir identifizieren, wo KI Ihnen am meisten hilft, quantifizieren den ROI und geben konkrete Handlungsempfehlungen. Ergebnis: Ein klarer Fahrplan für Ihre KI-Journey.',
        },
        {
          id: 28,
          question: 'Was ist der KI-Strategie-Sprint?',
          answer: 'Ein intensives 4-6 Wochen Programm, in dem wir mit Ihrem Team eine maßgeschneiderte KI-Strategie erarbeiten. Wir führen Workshops durch, definieren klare Ziele, planen Ressourcen und erstellen einen detaillierten Implementierungs-Roadmap. Am Ende: Ein konkreter, ausführbarer Plan.',
        },
        {
          id: 29,
          question: 'Wie kann ich mein Team auf KI vorbereiten?',
          answer: 'Mit unseren individuellen Workshops. Wir schulen Ihre Mitarbeiter – von Grundlagen bis zu praktischen Use-Cases. Ziel ist nicht, Data Scientists zu machen, sondern das Team KI-ready zu machen. Mitarbeiter verstehen den Wert, haben keine Angst vor der Technologie, und können Chancen erkennen.',
        },
        {
          id: 30,
          question: 'Was kostet ein Gespräch mit euch?',
          answer: 'Kostenlos! Wir bieten eine kostenlose Erstberatung an. Wir verstehen Ihre Situation, Ihre Ziele und Ihre Bedenken – völlig unverbindlich. Danach können Sie entscheiden, ob ein tieferes Projekt wie die Bereitschafts-Analyse für Sie sinnvoll ist. Kein Druck, keine versteckten Kosten.',
        },
      ],
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-primary-light text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Häufig gestellte Fragen</h1>
            <p className="text-xl text-gray-200">
              Alles, was Sie über KI für Ihr Unternehmen wissen müssen – in einer Übersicht
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            {faqs.map((category, idx) => (
              <div key={idx} className="mb-16">
                <h2 className="text-3xl font-bold text-primary mb-8 pb-4 border-b-2 border-accent">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((faq) => (
                    <FAQAccordion key={faq.id} question={faq.question} answer={faq.answer} />
                  ))}
                </div>
              </div>
            ))}

            {/* CTA Section */}
            <div className="mt-20 p-12 bg-gradient-to-br from-accent/10 to-accent-turquoise/10 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold text-primary mb-4">Haben Sie weitere Fragen?</h3>
              <p className="text-gray-700 mb-6">
                Wir helfen gerne. Kontaktieren Sie uns für eine kostenlose Beratung – völlig unverbindlich.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/#contact"
                  className="inline-block px-8 py-4 bg-accent hover:bg-accent-warm text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                >
                  Kontakt aufnehmen
                </a>
                <a
                  href="tel:+4917663422583"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
                >
                  Direkt anrufen: +49 176 63422583
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
