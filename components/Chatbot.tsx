'use client'

import { useEffect, useRef, useState } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatbotProps {
  isOpen?: boolean
  onClose?: () => void
}

// Quick starter questions organized by category
const QUICK_QUESTIONS = {
  general: [
    { text: 'Was ist KI?', label: 'KI Basics' },
    { text: 'Wie kann KI meinem Unternehmen helfen?', label: 'KI Vorteile' },
    { text: 'Ist KI sicher?', label: 'Sicherheit' },
  ],
  business: [
    { text: 'Wo steht mein Unternehmen beim Thema KI?', label: 'Wo stehen Sie?' },
    { text: 'Was sind die größten Zeitfresser in meinem Betrieb?', label: 'Zeitfresser' },
    { text: 'Welche Bedenken habe ich bei KI-Implementierung?', label: 'Bedenken' },
  ],
  services: [
    { text: 'Erzähl mir von der KI-Bereitschafts-Analyse', label: 'KI-Analyse' },
    { text: 'Wie funktioniert der KI-Strategie-Sprint?', label: 'KI-Strategie' },
    { text: 'Was kostet KI-Implementierung?', label: 'Preise' },
  ],
  contact: [
    { text: 'Ich möchte ein kostenloses Gespräch vereinbaren', label: 'Kontakt' },
    { text: 'Brauche ich technisches Wissen für KI?', label: 'Tech-Know-how' },
  ],
}

// Role-based starters
const ROLE_STARTERS = [
  { role: '👨‍💼 Geschäftsführer', prompt: 'Ich bin Geschäftsführer eines kleinen Unternehmens und überlege, wie KI uns helfen kann, rentabler zu werden.' },
  { role: '📊 Abteilungsleiter', prompt: 'Ich leite eine Abteilung und suche nach Wegen, die Effizienz meines Teams mit KI zu verbessern.' },
  { role: '💰 Finanzleitung', prompt: 'Ich bin in der Finanzabteilung - wie können wir KI einsetzen, um Kosten zu senken?' },
  { role: '🛒 Vertrieb/Kundensupport', prompt: 'Ich arbeite im Kundensupport - kann KI uns helfen, schneller und besser zu antworten?' },
]

export default function Chatbot({ isOpen: initialIsOpen = true, onClose }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(initialIsOpen)
  const [showQuickStart, setShowQuickStart] = useState(true)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Hallo! 👋 Ich bin der KI-Assistent von Aigenwerk. Ich kann dir Fragen zu KI, unseren Services und KI-Implementierung für dein Unternehmen beantworten. Was möchtest du wissen?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleQuickQuestion = (question: string) => {
    setShowQuickStart(false)
    handleSendMessageContent(question)
  }

  const handleRoleStarter = (prompt: string) => {
    setShowQuickStart(false)
    handleSendMessageContent(prompt)
  }

  const handleSendMessageContent = async (content: string) => {
    const userMessage: Message = {
      role: 'user',
      content: content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)
    await sendMessageToAPI([...messages, userMessage])
  }

  const sendMessageToAPI = async (messagesToSend: Message[]) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messagesToSend.map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        role: 'assistant',
        content:
          'Entschuldigung, es gab einen Fehler. Bitte versuche es später erneut oder kontaktiere uns direkt unter +49 176 63422583.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    handleSendMessageContent(input)
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-br from-accent to-accent-turquoise hover:from-accent-turquoise hover:to-accent text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 animate-bounce"
        aria-label="Open chatbot"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white p-4 flex justify-between items-center">
        <div>
          <h3 className="font-bold">Aigenwerk Assistant</h3>
          <p className="text-sm text-gray-200">KI-Fragen? Ich helfe gerne!</p>
        </div>
        <button
          onClick={() => {
            setIsOpen(false)
            onClose?.()
          }}
          className="text-white hover:bg-white/20 p-2 rounded-lg transition-all"
          aria-label="Close chatbot"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background-light">
        {messages.map((message, idx) => (
          <div
            key={idx}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.role === 'user'
                  ? 'bg-accent text-white rounded-br-none'
                  : 'bg-white text-gray-700 border border-gray-200 rounded-bl-none'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-gray-100' : 'text-gray-400'}`}>
                {message.timestamp.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {/* Quick Start Section - Only show if haven't started conversation */}
        {showQuickStart && messages.length <= 1 && (
          <div className="space-y-3 animate-in fade-in duration-300">
            {/* Role Starters */}
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">Ich bin...</p>
              <div className="grid grid-cols-2 gap-2">
                {ROLE_STARTERS.map((starter) => (
                  <button
                    key={starter.role}
                    onClick={() => handleRoleStarter(starter.prompt)}
                    disabled={loading}
                    className="text-left px-3 py-2 bg-gray-100 hover:bg-accent hover:text-white text-xs rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 hover:border-accent"
                  >
                    {starter.role}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Questions */}
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2 px-2">Schnelle Fragen</p>
              <div className="space-y-1">
                {Object.values(QUICK_QUESTIONS)
                  .flat()
                  .slice(0, 4)
                  .map((q) => (
                    <button
                      key={q.text}
                      onClick={() => handleQuickQuestion(q.text)}
                      disabled={loading}
                      className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-accent hover:text-white text-xs rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200 hover:border-accent"
                    >
                      <span className="font-medium">{q.label}:</span> {q.text}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-700 border border-gray-200 px-4 py-2 rounded-lg rounded-bl-none">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Stelle eine Frage..."
            disabled={loading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent disabled:bg-gray-100"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-4 py-2 bg-accent hover:bg-accent-warm text-white font-semibold rounded-lg disabled:bg-gray-300 transition-all duration-200 hover:scale-105 transform"
            aria-label="Send message"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          💡 Frag nach KI, unseren Services oder wie wir dir helfen können.
        </p>
      </form>
    </div>
  )
}
