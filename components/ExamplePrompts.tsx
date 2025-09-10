'use client'

import React from 'react'

interface ExamplePromptsProps {
  onSelectPrompt: (prompt: string) => void
}

const ExamplePrompts: React.FC<ExamplePromptsProps> = ({ onSelectPrompt }) => {
  const prompts = [
    {
      icon: '🌡️',
      text: 'Show temperature at 200m depth',
      query: 'What is the temperature at 200m depth in the Indian Ocean?'
    },
    {
      icon: '🧂',
      text: 'Salinity near the equator',
      query: 'Show me salinity levels near the equator in the Indian Ocean'
    },
    {
      icon: '💨',
      text: 'Oxygen levels in Arabian Sea',
      query: 'What are the oxygen levels in the Arabian Sea?'
    },
    {
      icon: '📈',
      text: 'Recent temperature trends',
      query: 'Show me recent temperature trends in the Indian Ocean'
    }
  ]

  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500 font-medium">Quick prompts:</p>
      <div className="grid grid-cols-2 gap-2">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onSelectPrompt(prompt.query)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm text-gray-700 transition-all hover:scale-105 text-left"
          >
            <span>{prompt.icon}</span>
            <span className="truncate">{prompt.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ExamplePrompts
