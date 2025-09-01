'use client'

import { Home, Users, Calendar, Utensils } from 'lucide-react'
import Link from 'next/link'

export default function Features() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 lg:px-8">
        
        {/* What You'll Do */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-serif font-black text-white mb-8">
            What You'll <span className="text-gradient">Experience</span>
          </h2>
        </div>

        {/* Experience Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="glass-card rounded-2xl p-6 text-center">
            <Utensils className="w-12 h-12 text-yellow mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Cook Together</h3>
            <p className="text-white/70">Learn family recipes</p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <Home className="w-12 h-12 text-yellow mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Live Daily Life</h3>
            <p className="text-white/70">Join family routines</p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <Users className="w-12 h-12 text-yellow mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Meet Locals</h3>
            <p className="text-white/70">Make real connections</p>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <Calendar className="w-12 h-12 text-yellow mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Cultural Events</h3>
            <p className="text-white/70">Festivals & traditions</p>
          </div>
        </div>

        {/* How It Works */}
        <div className="glass-card rounded-3xl p-16 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl lg:text-5xl font-serif font-black text-white mb-8">
              How CHE Works
            </h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 glass-button rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-dark-green font-bold text-2xl">1</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Choose Package</h4>
              <p className="text-white/70">3, 7, or 14 days with host families</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 glass-button rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-dark-green font-bold text-2xl">2</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Match & Book</h4>
              <p className="text-white/70">Find your perfect family match</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 glass-button rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-dark-green font-bold text-2xl">3</span>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Live & Learn</h4>
              <p className="text-white/70">Immerse in authentic culture</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link 
            href="/auth/signup" 
            className="glass-button text-dark-green px-12 py-6 rounded-2xl font-bold text-xl inline-flex items-center gap-3"
          >
            Start Your Cultural Journey
          </Link>
        </div>
      </div>
    </section>
  )
}
