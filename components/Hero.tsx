'use client'

import { ArrowRight, Home, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-20 py-8">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="glass-card rounded-2xl px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 glass-button rounded-xl flex items-center justify-center glow">
                  <span className="text-dark-green font-bold text-xl">🏠</span>
                </div>
                <span className="text-3xl font-serif font-bold text-gradient">CHE</span>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/auth/login" className="text-white/80 hover:text-yellow transition-all duration-300 font-medium">
                  Login
                </Link>
                <Link href="/auth/signup" className="glass-button text-dark-green px-6 py-3 rounded-xl font-semibold">
                  Join CHE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            
            <h1 className="text-7xl lg:text-9xl font-serif font-black leading-tight mb-8">
              <span className="text-gradient">Live</span> a Culture,<br />
              Not Just <span className="text-white/60">Visit</span> It
            </h1>
            
            <p className="text-2xl lg:text-3xl text-white/80 font-light leading-relaxed mb-16 max-w-4xl mx-auto">
              Cultural Homestay Exchange across CIS countries.<br />
              Live with families. Learn traditions. Create memories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
              <Link 
                href="/packages" 
                className="glass-button text-dark-green px-12 py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-2xl group"
              >
                Browse Experiences
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/auth/signup" 
                className="glass border-2 border-white/20 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all duration-300"
              >
                Become a Host
              </Link>
            </div>

            {/* Package Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="glass-card rounded-2xl p-8 hover:scale-105 transition-all duration-300">
                <Calendar className="w-10 h-10 text-yellow mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">3 Days</div>
                <div className="text-white/60 mb-4">Cultural Taste</div>
                <div className="text-yellow font-semibold">From $150</div>
              </div>
              <div className="glass-card rounded-2xl p-8 hover:scale-105 transition-all duration-300 border-2 border-yellow/30">
                <Calendar className="w-10 h-10 text-yellow mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">7 Days</div>
                <div className="text-white/60 mb-4">Deep Immersion</div>
                <div className="text-yellow font-semibold">From $350</div>
              </div>
              <div className="glass-card rounded-2xl p-8 hover:scale-105 transition-all duration-300">
                <Calendar className="w-10 h-10 text-yellow mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">14 Days</div>
                <div className="text-white/60 mb-4">Full Exchange</div>
                <div className="text-yellow font-semibold">From $650</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-yellow/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] bg-desert-sand/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-morning-blue/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </section>
  )
}
