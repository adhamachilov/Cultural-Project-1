'use client'

import { useState } from 'react'
import { Search, MapPin, Filter } from 'lucide-react'

export default function SearchSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')

  const countries = [
    'Russia', 'Kazakhstan', 'Uzbekistan', 'Kyrgyzstan', 
    'Azerbaijan', 'Tajikistan', 'Turkmenistan', 'Armenia'
  ]

  return (
    <section className="py-16 bg-dark-green border-t border-morning-blue border-opacity-30">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
            Find Your Perfect Cultural Experience
          </h2>
          <p className="text-xl text-morning-blue opacity-90 max-w-2xl mx-auto">
            Search by country, city, or cultural specialty to discover authentic family experiences
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Main Search Bar */}
          <div className="bg-morning-blue bg-opacity-20 border border-morning-blue border-opacity-30 rounded-2xl shadow-xl p-6 mb-8">
            <div className="grid md:grid-cols-3 gap-4">
              {/* Location Search */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-morning-blue w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by city or region..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-morning-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow text-dark-green"
                />
              </div>
              
              {/* Country Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-morning-blue w-5 h-5" />
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-morning-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow appearance-none text-dark-green"
                >
                  <option value="">All Countries</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>
              
              {/* Search Button */}
              <button className="bg-yellow text-dark-green px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
          </div>
          
          {/* Experience Type Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-desert-sand bg-opacity-90 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="text-xl font-semibold text-dark-green">General Cultural Experience</h3>
              </div>
              <p className="text-dark-green opacity-80 mb-4">
                Stay with welcoming families and experience daily life, local customs, and traditional hospitality
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Daily Life</span>
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Local Customs</span>
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Hospitality</span>
              </div>
            </div>
            
            <div className="bg-desert-sand bg-opacity-90 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold text-dark-green">Specific Cultural Experience</h3>
              </div>
              <p className="text-dark-green opacity-80 mb-4">
                Learn traditional crafts, cooking techniques, music, agriculture, and specialized cultural practices
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Crafting</span>
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Cooking</span>
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Music</span>
                <span className="bg-morning-blue bg-opacity-20 text-morning-blue px-3 py-1 rounded-full text-sm">Agriculture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
