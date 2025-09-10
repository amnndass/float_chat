'use client'

import React from 'react'

const LoadingDots: React.FC = () => {
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%]">
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-500 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          
          <div className="rounded-lg px-4 py-3 bg-slate-100">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-slate-400 rounded-full loading-dot"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full loading-dot"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full loading-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingDots
