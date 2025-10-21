'use client'

import { useState } from 'react'

interface FAQAccordionProps {
  question: string
  answer: string
}

export default function FAQAccordion({ question, answer }: FAQAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left bg-white hover:bg-background-light transition-colors flex justify-between items-start gap-4 group"
      >
        <span className="text-lg font-semibold text-primary group-hover:text-accent transition-colors flex-1">
          {question}
        </span>
        <span
          className={`text-accent text-2xl transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          ▼
        </span>
      </button>
      {isOpen && (
        <div className="animate-in fade-in duration-300">
          <div className="p-6 bg-background-light border-t border-gray-200 text-gray-700 leading-relaxed">
            {answer}
          </div>
        </div>
      )}
    </div>
  )
}
