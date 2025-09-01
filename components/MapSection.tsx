'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import map to avoid SSR issues
const Map = dynamic(() => import('./InteractiveMap'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-morning-blue rounded-xl animate-pulse"></div>
})

export default function MapSection() {
  return (
    <section className="py-16 bg-dark-green border-t border-morning-blue border-opacity-30">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
            Discover <span className="text-yellow">Russia & CIS</span>
          </h2>
          <p className="text-xl text-morning-blue opacity-90 max-w-2xl mx-auto">
            Explore our network of host families across diverse regions, each offering unique cultural experiences
          </p>
        </div>
        
        <div className="bg-morning-blue bg-opacity-20 border border-morning-blue border-opacity-30 rounded-2xl p-8 shadow-xl">
          <div className="h-96 lg:h-[500px] rounded-xl overflow-hidden">
            <Map />
          </div>
          
          {/* Country Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">🇷🇺</div>
              <div className="text-lg font-semibold text-white">Russia</div>
              <div className="text-morning-blue opacity-90">45 families</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">🇰🇿</div>
              <div className="text-lg font-semibold text-white">Kazakhstan</div>
              <div className="text-morning-blue opacity-90">28 families</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">🇺🇿</div>
              <div className="text-lg font-semibold text-white">Uzbekistan</div>
              <div className="text-morning-blue opacity-90">32 families</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">🇰🇬</div>
              <div className="text-lg font-semibold text-white">Kyrgyzstan</div>
              <div className="text-morning-blue opacity-90">18 families</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
