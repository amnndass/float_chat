'use client'

import React from 'react'

const HeroSection: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
        FloatChat
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Explore Indian Ocean Argo float data through natural language conversations. 
        Ask questions about temperature, salinity, oxygen levels, and oceanographic trends.
      </p>
      <div className="flex flex-wrap justify-center gap-2 mt-6">
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
          🌊 Real-time Ocean Data
        </span>
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
          🔬 Scientific Insights
        </span>
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
          📊 Data Visualization
        </span>
      </div>
    </div>
  )
}

export default HeroSection
