'use client'

import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.querySelector('.cursor-glow') as HTMLElement;
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);


  return (
    <div className="min-h-screen animated-bg">
      <div className="cursor-glow"></div>
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-dark-green/95 backdrop-blur-md rounded-full px-4 md:px-8 py-3 md:py-4 shadow-2xl border border-white/10">
          <div className="flex items-center space-x-4 md:space-x-8">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-yellow rounded-full flex items-center justify-center flex-shrink-0">
              <div className="w-2 h-2 md:w-3 md:h-3 bg-dark-green rounded-full"></div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-white/90 hover:text-yellow transition-colors text-sm font-medium">About</a>
              <a href="#packages" className="text-white/90 hover:text-yellow transition-colors text-sm font-medium">Packages</a>
              <a href="#locations" className="text-white/90 hover:text-yellow transition-colors text-sm font-medium">Locations</a>
              <a href="#contact" className="text-white/90 hover:text-yellow transition-colors text-sm font-medium">Contact</a>
              <div className="bg-white/10 rounded-full px-4 py-2">
                <span className="text-white text-sm font-medium">hello@che.com</span>
              </div>
            </div>
            <div className="md:hidden flex items-center space-x-3">
              <a href="#about" className="text-white/90 hover:text-yellow transition-colors text-xs font-medium">About</a>
              <a href="#packages" className="text-white/90 hover:text-yellow transition-colors text-xs font-medium">Packages</a>
              <div className="bg-white/10 rounded-full px-3 py-1">
                <span className="text-white text-xs font-medium">CHE</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-16 px-6">
        <div className="floating-particles">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
          <div className="particle particle-5"></div>
          <div className="particle particle-6"></div>
          <div className="particle particle-7"></div>
          <div className="particle particle-8"></div>
          <div className="particle particle-9"></div>
          <div className="particle particle-10"></div>
          <div className="particle particle-11"></div>
          <div className="particle particle-12"></div>
          <div className="particle particle-13"></div>
          <div className="particle particle-14"></div>
          <div className="particle particle-15"></div>
          <div className="particle particle-16"></div>
          <div className="particle particle-17"></div>
          <div className="particle particle-18"></div>
          <div className="particle particle-19"></div>
          <div className="particle particle-20"></div>
        </div>
        <div className="shooting-stars">
          <div className="shooting-star shooting-star-1"></div>
          <div className="shooting-star shooting-star-2"></div>
          <div className="shooting-star shooting-star-3"></div>
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-8 leading-tight">
            Live a Culture,<br />
            <span className="text-gradient">Not Just Visit It</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12">
            Cultural Homestay Exchange across CIS countries. Stay with families, learn traditions, create memories.
          </p>
          <button className="bg-yellow text-dark-green px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow/90 transition-colors">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">What Travelers Say</h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">Real experiences from our cultural exchange community</p>
        </div>

        {/* Row 1 - Right to Left */}
        <div className="testimonial-row mb-8">
          <div className="testimonial-track animate-scroll-right">
            {[
              { 
                name: "Dmitri Volkov", 
                country: "Russia", 
                text: "Living with Aigerim's family in Almaty was transformative. Every morning started with traditional tea and homemade bread, and I learned to make authentic beshbarmak. The family treated me like their own son, sharing Kazakh traditions and stories. I never expected to feel so at home in Kazakhstan.", 
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Anya Petrov", 
                country: "Belarus", 
                text: "The wine-making traditions in Kakheti were incredible. Giorgi's family shared secrets passed down through generations, and we harvested grapes at dawn. Learning the ancient qvevri method connected me to Georgian culture in ways I never imagined. Those two weeks changed my perspective on tradition and family.", 
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Viktor Kozlov", 
                country: "Ukraine", 
                text: "Samarkand's silk weaving workshops opened my eyes to an ancient art form. Master Gulnara taught me patterns that tell stories of mountains and legends. The patience required was meditative, and I gained deep appreciation for Uzbek craftsmanship. I brought home more than silk - I brought understanding.", 
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Svetlana Ivanova", 
                country: "Russia", 
                text: "Living with a family in Bukhara was the highlight of my Central Asian journey. Their hospitality was overwhelming - sharing meals, stories, and daily routines with such warmth. I learned to cook plov in their traditional tandoor and felt like I truly understood Uzbek culture from within.", 
                image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Artem Smirnov", 
                country: "Kazakhstan", 
                text: "Staying with a Georgian family in Tbilisi felt like discovering a second home. They included me in everything - from family celebrations to wine tastings in their cellar. The cultural exchange went both ways as I shared Kazakh traditions while learning Georgian customs.", 
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Natalya Kuznetsova", 
                country: "Kyrgyzstan", 
                text: "I learned traditional ceramic painting in Samarkand, and it changed my perspective on art and patience. Each brushstroke required precision and understanding of ancient symbolism. The master craftsman shared the meaning behind every pattern. My finished piece reminds me of this incredible cultural experience.", 
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
              }
            ].concat([
              { 
                name: "Dmitri Volkov", 
                country: "Russia", 
                text: "Living with Aigerim's family in Almaty was transformative. Every morning started with traditional tea and homemade bread, and I learned to make authentic beshbarmak. The family treated me like their own son, sharing Kazakh traditions and stories. I never expected to feel so at home in Kazakhstan.", 
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Anya Petrov", 
                country: "Belarus", 
                text: "The wine-making traditions in Kakheti were incredible. Giorgi's family shared secrets passed down through generations, and we harvested grapes at dawn. Learning the ancient qvevri method connected me to Georgian culture in ways I never imagined. Those two weeks changed my perspective on tradition and family.", 
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Viktor Kozlov", 
                country: "Ukraine", 
                text: "Samarkand's silk weaving workshops opened my eyes to an ancient art form. Master Gulnara taught me patterns that tell stories of mountains and legends. The patience required was meditative, and I gained deep appreciation for Uzbek craftsmanship. I brought home more than silk - I brought understanding.", 
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Svetlana Ivanova", 
                country: "Russia", 
                text: "Living with a family in Bukhara was the highlight of my Central Asian journey. Their hospitality was overwhelming - sharing meals, stories, and daily routines with such warmth. I learned to cook plov in their traditional tandoor and felt like I truly understood Uzbek culture from within.", 
                image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Artem Smirnov", 
                country: "Kazakhstan", 
                text: "Staying with a Georgian family in Tbilisi felt like discovering a second home. They included me in everything - from family celebrations to wine tastings in their cellar. The cultural exchange went both ways as I shared Kazakh traditions while learning Georgian customs.", 
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Natalya Kuznetsova", 
                country: "Kyrgyzstan", 
                text: "I learned traditional ceramic painting in Samarkand, and it changed my perspective on art and patience. Each brushstroke required precision and understanding of ancient symbolism. The master craftsman shared the meaning behind every pattern. My finished piece reminds me of this incredible cultural experience.", 
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
              }
            ]).map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="testimonial-avatar mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-white/60 text-sm">{testimonial.country}</p>
                  </div>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{testimonial.text}</p>
                <div className="flex text-yellow text-xs mt-4">★★★★★</div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Left to Right */}
        <div className="testimonial-row mb-8">
          <div className="testimonial-track animate-scroll-left">
            {[
              { 
                name: "Alexei Petrov", 
                country: "Russia", 
                text: "Learning the dombra in Kazakhstan was magical. My host father Askar shared stories behind each melody, explaining how music carries the history of the steppes. Every evening we'd sit together and he'd tell me about his grandfather's songs. The instrument became a bridge between our cultures.", 
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Irina Volkov", 
                country: "Belarus", 
                text: "Georgian polyphonic singing lessons were incredible. The harmonies tell stories of mountains and valleys, and I learned why UNESCO protects this tradition. Nino's family taught me that each voice represents elements of nature. We practiced in their courtyard every evening, and neighbors would join in.", 
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Mikhail Orlov", 
                country: "Ukraine", 
                text: "Learning traditional carpet weaving in Armenia was deeply meditative. Each knot carries centuries of heritage, and Anahit taught me that every pattern has meaning. The process required patience and focus, but became a form of moving meditation. I created a small rug that now hangs in my Kyiv apartment.", 
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Elena Smirnova", 
                country: "Russia", 
                text: "Babushka Vera in Saint Petersburg taught me to make perfect borscht and pelmeni. Her secret ingredients and techniques, passed down through generations, are now mine to share. We'd spend hours in her kitchen while she told stories about surviving the siege of Leningrad.", 
                image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Ruslan Nazarov", 
                country: "Kyrgyzstan", 
                text: "Learning to prepare traditional lagman noodles in my homeland was therapeutic. The family shared stories while we cooked together, and food became a bridge between generations. Gulnara taught me that making lagman is about bringing people together. Those kitchen conversations deepened my appreciation for our culture.", 
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Olga Fedorova", 
                country: "Moldova", 
                text: "Walking through Registan Square in Samarkand felt like stepping into another century. Our local guide shared stories that made the ancient monuments come alive. Rustam's family has lived in Samarkand for generations, and he told us legends about the madrasas and minarets.", 
                image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face"
              }
            ].concat([
              { 
                name: "Alexei Petrov", 
                country: "Russia", 
                text: "Learning the dombra in Kazakhstan was magical. My host father Askar shared stories behind each melody, explaining how music carries the history of the steppes. Every evening we'd sit together and he'd tell me about his grandfather's songs. The instrument became a bridge between our cultures.", 
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Irina Volkov", 
                country: "Belarus", 
                text: "Georgian polyphonic singing lessons were incredible. The harmonies tell stories of mountains and valleys, and I learned why UNESCO protects this tradition. Nino's family taught me that each voice represents elements of nature. We practiced in their courtyard every evening, and neighbors would join in.", 
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Mikhail Orlov", 
                country: "Ukraine", 
                text: "Learning traditional carpet weaving in Armenia was deeply meditative. Each knot carries centuries of heritage, and Anahit taught me that every pattern has meaning. The process required patience and focus, but became a form of moving meditation. I created a small rug that now hangs in my Kyiv apartment.", 
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Elena Smirnova", 
                country: "Russia", 
                text: "Babushka Vera in Saint Petersburg taught me to make perfect borscht and pelmeni. Her secret ingredients and techniques, passed down through generations, are now mine to share. We'd spend hours in her kitchen while she told stories about surviving the siege of Leningrad.", 
                image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Ruslan Nazarov", 
                country: "Kyrgyzstan", 
                text: "Learning to prepare traditional lagman noodles in my homeland was therapeutic. The family shared stories while we cooked together, and food became a bridge between generations. Gulnara taught me that making lagman is about bringing people together. Those kitchen conversations deepened my appreciation for our culture.", 
                image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
              },
              { 
                name: "Olga Fedorova", 
                country: "Moldova", 
                text: "Walking through Registan Square in Samarkand felt like stepping into another century. Our local guide shared stories that made the ancient monuments come alive. Rustam's family has lived in Samarkand for generations, and he told us legends about the madrasas and minarets.", 
                image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face"
              }
            ]).map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="testimonial-avatar mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-white/60 text-sm">{testimonial.country}</p>
                  </div>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{testimonial.text}</p>
                <div className="flex text-yellow text-xs mt-4">★★★★★</div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Interactive Map Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Discover Host Families</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Explore authentic cultural experiences across Russia and CIS countries with our welcoming host families
            </p>
          </div>
          
          <div className="relative bg-dark-green/30 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            <div className="map-container relative overflow-hidden rounded-2xl h-96 md:h-[500px]">
              {/* Embedded Real World Map */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25308988.04823!2d37.6173!3d55.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQ1JzIwLjkiTiAzN8KwMzcnMDIuMyJF!5e0!3m2!1sen!2s!4v1000000000000!5m2!1sen!2s&zoom=3"
                className="w-full h-full border-0 rounded-2xl"
                style={{filter: 'hue-rotate(200deg) saturate(0.7) brightness(0.8)'}}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
              
              {/* Overlay with CIS Countries Highlighting */}
              <div className="absolute inset-0 pointer-events-none">
                <svg viewBox="0 0 1000 500" className="w-full h-full">
                  {/* Host Family Markers */}
                  
                  {/* Moscow */}
                  <g className="family-marker pointer-events-auto" transform="translate(520, 180)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Moscow</text>
                  </g>
                  
                  {/* St. Petersburg */}
                  <g className="family-marker pointer-events-auto" transform="translate(480, 120)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">St. Petersburg</text>
                  </g>
                  
                  {/* Kiev */}
                  <g className="family-marker pointer-events-auto" transform="translate(420, 220)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Kiev</text>
                  </g>
                  
                  {/* Minsk */}
                  <g className="family-marker pointer-events-auto" transform="translate(400, 180)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Minsk</text>
                  </g>
                  
                  {/* Almaty */}
                  <g className="family-marker pointer-events-auto" transform="translate(650, 280)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Almaty</text>
                  </g>
                  
                  {/* Bishkek */}
                  <g className="family-marker pointer-events-auto" transform="translate(680, 300)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Bishkek</text>
                  </g>
                  
                  {/* Chisinau */}
                  <g className="family-marker pointer-events-auto" transform="translate(380, 210)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Chisinau</text>
                  </g>
                  
                  {/* Kazan */}
                  <g className="family-marker pointer-events-auto" transform="translate(560, 160)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Kazan</text>
                  </g>
                  
                  {/* Novosibirsk */}
                  <g className="family-marker pointer-events-auto" transform="translate(720, 180)">
                    <circle r="12" fill="rgba(253, 235, 55, 0.3)" className="marker-pulse" />
                    <circle r="8" fill="#fdeb37" />
                    <circle r="4" fill="#ffffff" />
                    <text x="20" y="5" fill="white" fontSize="14" fontWeight="bold" className="drop-shadow-lg">Novosibirsk</text>
                  </g>
                </svg>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow mb-2">150+</div>
                <div className="text-white/70">Host Families</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow mb-2">7</div>
                <div className="text-white/70">CIS Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow mb-2">25+</div>
                <div className="text-white/70">Cities Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark-green/50 backdrop-blur-sm border-t border-white/10 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8">
            <h3 className="font-serif text-2xl font-bold mb-4">Cultural Homestay Exchange</h3>
            <p className="text-white/70 max-w-md mx-auto">
              Connecting travelers with authentic cultural experiences across CIS countries.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <a href="#" className="text-white/70 hover:text-white transition-colors">About</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Host Families</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Destinations</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-white/50 text-sm">
            2024 Cultural Homestay Exchange. All rights reserved.
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
