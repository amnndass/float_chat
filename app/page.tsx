'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import ChatInterface from '@/components/ChatInterface'
import HeroSection from '@/components/HeroSection'
import VisualizationPlaceholder from '@/components/VisualizationPlaceholder'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <HeroSection />
        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          <ChatInterface />
          <VisualizationPlaceholder />
        </div>
      </main>
    </div>
  )
}
