'use client'

import React, { useState, useEffect } from 'react'

// Mock data for visualizations
const temperatureData = [
  { depth: 0, temp: 28.5 },
  { depth: 50, temp: 26.2 },
  { depth: 100, temp: 22.8 },
  { depth: 200, temp: 18.5 },
  { depth: 300, temp: 15.2 },
  { depth: 500, temp: 12.1 },
  { depth: 750, temp: 8.7 },
  { depth: 1000, temp: 6.2 },
]

const salinityHeatmapData = [
  [34.2, 34.5, 34.8, 35.1, 35.4, 35.7, 36.0],
  [34.1, 34.4, 34.7, 35.0, 35.3, 35.6, 35.9],
  [34.0, 34.3, 34.6, 34.9, 35.2, 35.5, 35.8],
  [33.9, 34.2, 34.5, 34.8, 35.1, 35.4, 35.7],
  [33.8, 34.1, 34.4, 34.7, 35.0, 35.3, 35.6],
]

const timeSeriesData = [
  { month: 'Jan', temp: 27.2, salinity: 35.1 },
  { month: 'Feb', temp: 27.8, salinity: 35.2 },
  { month: 'Mar', temp: 28.5, salinity: 35.0 },
  { month: 'Apr', temp: 29.1, salinity: 34.9 },
  { month: 'May', temp: 28.9, salinity: 34.8 },
  { month: 'Jun', temp: 27.6, salinity: 35.0 },
]

const VisualizationPlaceholder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'heatmap' | 'timeseries' | 'map'>('profile')
  const [animationStep, setAnimationStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationStep(prev => (prev + 1) % 100)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  const renderTemperatureProfile = () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-full max-w-md">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Temperature Profile (°C)</h4>
        <div className="relative">
          {/* Y-axis (depth) */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pr-2">
            <span>0m</span>
            <span>200m</span>
            <span>500m</span>
            <span>1000m</span>
          </div>
          
          {/* Chart area */}
          <div className="ml-8 relative bg-gradient-to-b from-red-100 via-yellow-100 to-blue-100 rounded-lg p-4 h-64">
            {temperatureData.map((point, index) => (
              <div
                key={index}
                className="absolute w-2 h-2 bg-blue-600 rounded-full transform -translate-x-1 -translate-y-1"
                style={{
                  left: `${(point.temp - 5) * 3}%`,
                  top: `${(point.depth / 1000) * 100}%`,
                  opacity: animationStep > index * 10 ? 1 : 0.3,
                  transition: 'opacity 0.3s ease'
                }}
              />
            ))}
            
            {/* Temperature line */}
            <svg className="absolute inset-0 w-full h-full">
              <path
                d={`M ${(temperatureData[0].temp - 5) * 3 * 0.01 * 240} 16 ${temperatureData.slice(1).map((point, index) => 
                  `L ${(point.temp - 5) * 3 * 0.01 * 240} ${(point.depth / 1000) * 240 + 16}`
                ).join(' ')}`}
                stroke="#2563eb"
                strokeWidth="2"
                fill="none"
                strokeDasharray={`${animationStep * 5} 500`}
              />
            </svg>
          </div>
          
          {/* X-axis */}
          <div className="ml-8 mt-2 flex justify-between text-xs text-gray-500">
            <span>5°C</span>
            <span>15°C</span>
            <span>25°C</span>
            <span>30°C</span>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSalinityHeatmap = () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-full max-w-md">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Salinity Distribution (PSU)</h4>
        <div className="grid grid-cols-7 gap-1">
          {salinityHeatmapData.flat().map((value, index) => (
            <div
              key={index}
              className="aspect-square rounded flex items-center justify-center text-xs font-medium transition-all duration-300"
              style={{
                backgroundColor: `hsl(${240 - (value - 33.8) * 60}, 70%, ${50 + (value - 33.8) * 10}%)`,
                color: value > 35.0 ? 'white' : 'black',
                transform: animationStep > index * 2 ? 'scale(1)' : 'scale(0.8)',
                opacity: animationStep > index * 2 ? 1 : 0.6
              }}
            >
              {value.toFixed(1)}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Low Salinity</span>
          <span>High Salinity</span>
        </div>
      </div>
    </div>
  )

  const renderTimeSeries = () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-full max-w-md">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Monthly Trends</h4>
        <div className="relative h-48 bg-gray-50 rounded-lg p-4">
          {/* Grid lines */}
          <div className="absolute inset-4 grid grid-rows-4 grid-cols-6 opacity-20">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="border border-gray-300"></div>
            ))}
          </div>
          
          {/* Data points */}
          {timeSeriesData.map((point, index) => (
            <div key={index} className="absolute">
              {/* Temperature point */}
              <div
                className="w-3 h-3 bg-red-500 rounded-full"
                style={{
                  left: `${index * 16 + 5}%`,
                  bottom: `${((point.temp - 26) / 4) * 80 + 10}%`,
                  opacity: animationStep > index * 15 ? 1 : 0.3,
                  transition: 'opacity 0.3s ease'
                }}
              />
              {/* Salinity point */}
              <div
                className="w-3 h-3 bg-blue-500 rounded-full"
                style={{
                  left: `${index * 16 + 5}%`,
                  bottom: `${((point.salinity - 34.5) / 1) * 80 + 10}%`,
                  opacity: animationStep > index * 15 + 5 ? 1 : 0.3,
                  transition: 'opacity 0.3s ease'
                }}
              />
            </div>
          ))}
          
          {/* Legend */}
          <div className="absolute top-2 right-2 text-xs">
            <div className="flex items-center gap-1 mb-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Temperature</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Salinity</span>
            </div>
          </div>
        </div>
        
        {/* X-axis labels */}
        <div className="flex justify-between mt-2 text-xs text-gray-500 px-4">
          {timeSeriesData.map(point => (
            <span key={point.month}>{point.month}</span>
          ))}
        </div>
      </div>
    </div>
  )

  const renderOceanMap = () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-full max-w-md">
        <h4 className="text-sm font-semibold text-gray-700 mb-4">Indian Ocean Argo Float Locations</h4>
        <div className="relative bg-gradient-to-b from-blue-200 to-blue-400 rounded-lg h-48 overflow-hidden">
          {/* Landmasses */}
          <div className="absolute top-0 left-0 w-16 h-20 bg-green-300 rounded-br-3xl opacity-80"></div>
          <div className="absolute top-4 right-8 w-12 h-16 bg-green-300 rounded-bl-2xl opacity-80"></div>
          <div className="absolute bottom-0 left-4 w-20 h-12 bg-green-300 rounded-tr-3xl opacity-80"></div>
          
          {/* Float positions */}
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-pulse"
              style={{
                left: `${20 + (index % 4) * 15 + Math.random() * 10}%`,
                top: `${20 + Math.floor(index / 4) * 20 + Math.random() * 10}%`,
                animationDelay: `${index * 0.2}s`,
                opacity: animationStep > index * 8 ? 1 : 0.3,
                transition: 'opacity 0.3s ease'
              }}
            />
          ))}
          
          {/* Current patterns */}
          <svg className="absolute inset-0 w-full h-full opacity-30">
            <path
              d="M 20 60 Q 80 40 140 80 Q 200 120 260 100"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
            <path
              d="M 40 100 Q 100 80 160 120 Q 220 160 280 140"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />
          </svg>
          
          {/* Legend */}
          <div className="absolute bottom-2 left-2 text-xs text-white">
            <div className="flex items-center gap-1 mb-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>Active Floats</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-0.5 bg-white opacity-60"></div>
              <span>Currents</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden h-[600px] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
        <h2 className="text-white text-lg font-semibold">Data Visualizations</h2>
        <p className="text-purple-100 text-sm">Interactive oceanographic data displays</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 bg-gray-50">
        {[
          { id: 'profile', label: 'Temperature Profile', icon: '🌡️' },
          { id: 'heatmap', label: 'Salinity Map', icon: '🗺️' },
          { id: 'timeseries', label: 'Time Series', icon: '📈' },
          { id: 'map', label: 'Float Locations', icon: '🌊' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-purple-600 border-b-2 border-purple-600 bg-white'
                : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {activeTab === 'profile' && renderTemperatureProfile()}
        {activeTab === 'heatmap' && renderSalinityHeatmap()}
        {activeTab === 'timeseries' && renderTimeSeries()}
        {activeTab === 'map' && renderOceanMap()}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Mock data for demonstration • Real-time Argo float data integration coming soon
        </p>
      </div>
    </div>
  )
}

export default VisualizationPlaceholder
