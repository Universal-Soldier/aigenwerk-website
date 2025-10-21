'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Aigenwerk</h3>
            <p className="text-gray-300 text-sm">
              KI-Beratung für kleine und mittlere Unternehmen. Wir helfen Ihnen, KI strategisch einzuführen.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">Über uns</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
            <div className="text-sm text-gray-300 space-y-2">
              <p>
                <strong>Telefon:</strong>{' '}
                <a href="tel:+4917663422583" className="hover:text-accent transition-colors">
                  +49 176 63422583
                </a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:info@aigenwerk.com" className="hover:text-accent transition-colors">
                  info@aigenwerk.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Aigenwerk. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/impressum" className="hover:text-accent transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-accent transition-colors">
              Datenschutzerklärung
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
