import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aigenwerk - KI Beratung für KMU',
  description: 'Professionelle KI-Beratung für kleine und mittlere Unternehmen. Strategische KI-Implementierung, Workshops und digitale Transformation.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="bg-background antialiased">
        {children}
      </body>
    </html>
  )
}
