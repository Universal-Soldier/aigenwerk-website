export default function HeroSection() {
  return (
    <section className="min-h-screen relative flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-team-collaboration.png"
          alt="Team collaboration with AI"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center text-white relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          KI für Ihr Unternehmen – <span className="text-accent">einfach gemacht</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
          Strategische KI-Beratung speziell für kleine und mittlere Unternehmen.
          Keine Komplexität, keine unnötige Jargon – nur praktische Lösungen.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#contact"
            className="px-8 py-4 bg-accent hover:bg-accent-turquoise text-primary font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-105 text-lg"
          >
            Jetzt starten
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white hover:bg-gray-100 text-primary font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-150 hover:scale-105 text-lg"
          >
            Mehr erfahren
          </a>
        </div>

        <p className="text-sm text-gray-300">
          ✓ Kostenlose Erstberatung • ✓ Maßgeschneiderte Lösungen • ✓ Schnelle Ergebnisse
        </p>
      </div>
    </section>
  )
}
