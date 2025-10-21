# Aigenwerk Website

Professionelle KI-Beratungswebsite für kleine und mittlere Unternehmen (KMU).

## Überblick

Die Aigenwerk-Website ist eine moderne, responsive Next.js-Anwendung mit folgenden Features:

- **Sticky Navigation** mit immer sichtbarem Kontakt-Button
- **Hero Section** mit starkem CTA
- **4 Core Services** mit Beschreibungen
- **AI Basics Section** für Einsteiger mit expandable FAQs
- **Praktische Beispiele & ROI** mit messbaren Ergebnissen
- **Kontaktformular** mit Validierung und Datenschutz
- **About Us Page** mit Unternehmensphilosophie
- **Services Details Page** mit umfangreicher Information
- **Footer** mit Legal Pages
- **Mobile-First Responsive Design**
- **Micro-Interactions** (Hover-Effekte, Animationen)
- **Accessibility Features** (Focus Rings, ARIA Labels, Kontraste)

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Open Sans, Inter
- **Hosting**: Ready for Vercel, Netlify, oder eigener Server

## Installation

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Entwicklungsserver starten
npm run dev

# 3. Im Browser öffnen
# http://localhost:3000
```

## Verfügbare Skripte

```bash
# Entwicklungsserver
npm run dev

# Produktions-Build
npm run build

# Production starten
npm start

# Linting
npm run lint
```

## Projektstruktur

```
aigenwerk-website/
├── app/
│   ├── layout.tsx              # Root Layout
│   ├── page.tsx                # Home Page
│   ├── globals.css             # Global Styles
│   ├── about/
│   │   └── page.tsx            # About Us Page
│   ├── services/
│   │   └── page.tsx            # Services Page
│   ├── impressum/
│   │   └── page.tsx            # Legal - Impressum
│   └── datenschutz/
│       └── page.tsx            # Legal - Privacy Policy
├── components/
│   ├── Header.tsx              # Navigation Header
│   ├── HeroSection.tsx         # Landing Hero
│   ├── ServicesSection.tsx     # Services Grid
│   ├── AIBasicsSection.tsx     # FAQ Accordion
│   ├── ROIExamplesSection.tsx  # Practical Examples
│   ├── ContactForm.tsx         # Contact Form
│   └── Footer.tsx              # Footer
├── tailwind.config.ts          # Tailwind Configuration
├── tsconfig.json               # TypeScript Config
└── package.json                # Dependencies
```

## Design System

### Farben

- **Primär**: Navy Blue (#1A1A40) - Seriös, vertrauenswürdig
- **Sekundär**: Sky Blue (#00A8E8) - Accent, CTAs
- **Warm**: Orange (#FF7A59) - Highlights
- **Turquoise**: (#67C6E3) - Zusätzlicher Accent
- **Hintergrund**: Weiß/Hell Grau (#F5F7FA)

### Typographie

- **Headlines**: Inter (modern, geometrisch)
- **Body Text**: Open Sans (lesbar, freundlich)
- **Font Sizes**: Großzügige Größen für alle Altersgruppen

## Wichtige Seiten

### Home (/)
- Hero mit Hauptbotschaft
- Services Overview
- AI Basics für Einsteiger
- Praktische Beispiele mit ROI
- Kontaktformular
- Chatbot Demo (noch zu implementieren)

### Services (/services)
- Detaillierte Servicebeschreibungen
- Dauer und Outcome pro Service
- CTA für jede Leistung

### About (/about)
- Unternehmensphilosophie
- Team-Vorstellung
- Warum Aigenwerk

### Legal
- `/impressum` - Impressum (Placeholder)
- `/datenschutz` - Datenschutzerklärung (Placeholder)

## Konfiguration & Customization

### Kontaktdaten
Telefon und Email sind aktuell hart codiert:
- Telefon: +49 176 63422583
- Email: info@aigenwerk.com

Diese finden Sie in:
- `components/Footer.tsx`
- `components/Header.tsx`
- `components/ContactForm.tsx`

### Farben anpassen
Alle Farben sind in `tailwind.config.ts` definiert. Sie können diese einfach ändern:

```typescript
colors: {
  primary: '#1A1A40',        // Navy
  accent: '#00A8E8',         // Sky Blue
  'accent-warm': '#FF7A59',  // Orange
  // ...
}
```

### Text/Inhalte
Alle Texte sind direkt in den Komponenten enthalten. Sie können diese einfach bearbeiten:

- Services: `components/ServicesSection.tsx`
- FAQs: `components/AIBasicsSection.tsx`
- Beispiele: `components/ROIExamplesSection.tsx`

## Deployment

### Vercel (Empfohlen)
```bash
# 1. Mit Vercel CLI
vercel

# Oder: Mit GitHub Push
# - Repository zu GitHub pushen
# - Vercel mit GitHub verbinden
# - Auto-Deploy konfigurieren
```

### Netlify
```bash
# 1. Mit Netlify CLI
npm install -g netlify-cli
netlify deploy --prod
```

### Eigener Server
```bash
# 1. Build erstellen
npm run build

# 2. Production Server starten
npm start
```

## Noch zu implementieren

- ✓ Grundstruktur & Design
- ✓ Navigation & Header
- ✓ Hero Section
- ✓ Services Übersicht
- ✓ AI Basics / FAQ
- ✓ ROI Examples
- ✓ Kontaktformular
- ⏳ **Chatbot Demo** (Claude API Integration)
- ⏳ **Testimonials/Case Studies Section**
- ⏳ Email Integration (Newsletter, Kontaktformular)
- ⏳ Blog/Newsroom
- ⏳ SEO Optimization
- ⏳ Analytics Integration

## Placeholder-Inhalte

Die folgenden Elemente enthalten Placeholders, die Sie später personalisieren können:

- `app/about/page.tsx` - Team-Vorstellung und Unternehmensphilosophie
- `app/impressum/page.tsx` - Impressum (rechtliche Anforderungen)
- `app/datenschutz/page.tsx` - Datenschutzerklärung (GDPR-konform)
- `components/ContactForm.tsx` - Form Submission (Backend Integration erforderlich)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Browsers

## Performance

Die Website ist optimiert für:
- ✓ Mobile-First Design
- ✓ Fast Loading Times
- ✓ Accessibility (WCAG 2.1 AA)
- ✓ SEO-friendly Structure
- ✓ Responsive Images

## Lizenz

Privat für Aigenwerk

---

Bei Fragen oder Änderungswünschen gerne melden!
