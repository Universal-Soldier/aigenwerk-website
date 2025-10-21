'use client'

import Link from 'next/link'
import { useState } from 'react'
import Logo from './Logo'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-primary hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/services" className="text-primary hover:text-accent transition-colors">
            Services
          </Link>
          <Link href="/about" className="text-primary hover:text-accent transition-colors">
            Über uns
          </Link>
          <Link href="/faq" className="text-primary hover:text-accent transition-colors">
            FAQ
          </Link>
        </div>

        {/* CTA Button */}
        <Link
          href="#contact"
          className="hidden md:inline-block px-6 py-3 bg-accent hover:bg-accent-turquoise text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-150 hover:scale-105"
        >
          Kontakt aufnehmen
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col gap-1.5"
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-primary transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-primary transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-primary transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-primary hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/services" className="text-primary hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Services
            </Link>
            <Link href="/about" className="text-primary hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Über uns
            </Link>
            <Link href="/faq" className="text-primary hover:text-accent transition-colors" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </Link>
            <Link
              href="#contact"
              className="w-full px-6 py-3 bg-accent hover:bg-accent-turquoise text-white font-semibold rounded-lg text-center transition-all duration-150"
              onClick={() => setMobileMenuOpen(false)}
            >
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
