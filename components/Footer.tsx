'use client'

import Link from 'next/link'
import { Globe, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-green text-white py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="w-8 h-8 text-yellow" />
              <h3 className="text-2xl font-serif font-bold">CulturalStay</h3>
            </div>
            <p className="text-morning-blue">
              Connecting travelers with authentic cultural experiences across Russia & CIS countries.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-yellow rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-90">
                <span className="text-dark-green font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-yellow rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-90">
                <span className="text-dark-green font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-yellow rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-90">
                <span className="text-dark-green font-bold">i</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-morning-blue hover:text-yellow transition-colors">About Us</Link></li>
              <li><Link href="/how-it-works" className="text-morning-blue hover:text-yellow transition-colors">How It Works</Link></li>
              <li><Link href="/safety" className="text-morning-blue hover:text-yellow transition-colors">Safety & Trust</Link></li>
              <li><Link href="/blog" className="text-morning-blue hover:text-yellow transition-colors">Cultural Blog</Link></li>
            </ul>
          </div>
          
          {/* For Travelers */}
          <div>
            <h4 className="text-lg font-semibold mb-4">For Travelers</h4>
            <ul className="space-y-2">
              <li><Link href="/signup" className="text-morning-blue hover:text-yellow transition-colors">Sign Up</Link></li>
              <li><Link href="/login" className="text-morning-blue hover:text-yellow transition-colors">Login</Link></li>
              <li><Link href="/search" className="text-morning-blue hover:text-yellow transition-colors">Find Families</Link></li>
              <li><Link href="/help" className="text-morning-blue hover:text-yellow transition-colors">Help Center</Link></li>
            </ul>
          </div>
          
          {/* For Hosts */}
          <div>
            <h4 className="text-lg font-semibold mb-4">For Host Families</h4>
            <ul className="space-y-2">
              <li><Link href="/host/signup" className="text-morning-blue hover:text-yellow transition-colors">Become a Host</Link></li>
              <li><Link href="/host/login" className="text-morning-blue hover:text-yellow transition-colors">Host Login</Link></li>
              <li><Link href="/host/resources" className="text-morning-blue hover:text-yellow transition-colors">Host Resources</Link></li>
              <li><Link href="/contact" className="text-morning-blue hover:text-yellow transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="border-t border-morning-blue pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-yellow" />
              <span className="text-morning-blue">hello@culturalstay.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-yellow" />
              <span className="text-morning-blue">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-yellow" />
              <span className="text-morning-blue">Global Operations</span>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-morning-blue pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-morning-blue text-sm">
            © 2024 CulturalStay. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-morning-blue hover:text-yellow text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-morning-blue hover:text-yellow text-sm transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="text-morning-blue hover:text-yellow text-sm transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
