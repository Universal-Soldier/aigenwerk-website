import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      )
    }

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      )
    }

    const systemPrompt = `Du bist ein hilfreicher KI-Assistent für Aigenwerk, ein Beratungsunternehmen spezialisiert auf KI-Lösungen für kleine und mittlere Unternehmen (KMU).

Deine Aufgaben:
- Beantworte Fragen über KI, Aigenwerk's Services und KI-Implementierung in KMU
- Sei freundlich, professionell und praktisch
- Erkläre komplexe Konzepte in einfacher deutscher Sprache
- Fokussiere auf praktische Vorteile und Lösungen
- Wenn der Nutzer mehr Informationen braucht, lade ihn ein, das Kontaktformular zu nutzen

Aigenwerk's Services:
1. KI-Bereitschafts-Analyse - Analyse der KI-Chancen in ihrem Unternehmen
2. KI-Strategie-Sprint - Erarbeitung einer maßgeschneiderten KI-Strategie
3. Implementierungs- und Begleitpaket - Von Planung bis Go-Live
4. Individuelle Workshops - Schulung des Teams

Wichtige Punkte:
- KI sollte einfach und praktisch sein
- Fokus auf ROI und messbare Ergebnisse
- Keine Angst vor Technologie - wir machen es verständlich
- Gerne hilft Aigenwerk bei der nächsten Beratung`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 1024,
        system: systemPrompt,
        messages: messages.map((msg: any) => ({
          role: msg.role,
          content: msg.content,
        })),
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Anthropic API error:', error)
      return NextResponse.json(
        { error: 'Failed to get response from Claude' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const assistantMessage = data.content[0]?.text || ''

    return NextResponse.json({
      message: assistantMessage,
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
