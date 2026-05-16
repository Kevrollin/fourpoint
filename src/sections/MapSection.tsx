'use client'

import { ArrowRight, MapPin } from 'lucide-react'

export default function MapSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Map visual */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden h-80 md:h-96 relative">
              {/* Simulated map background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
                {/* Map grid lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Roads */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="40%" x2="100%" y2="40%" stroke="#d1d5db" strokeWidth="8"/>
                  <line x1="0" y1="65%" x2="100%" y2="65%" stroke="#d1d5db" strokeWidth="5"/>
                  <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#d1d5db" strokeWidth="8"/>
                  <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#d1d5db" strokeWidth="5"/>
                  {/* Diagonal */}
                  <line x1="0" y1="0" x2="40%" y2="50%" stroke="#d1d5db" strokeWidth="4"/>

                  {/* Green blocks (buildings/parks) */}
                  <rect x="31%" y="20%" width="15%" height="18%" rx="4" fill="#dcfce7" opacity="0.7"/>
                  <rect x="50%" y="15%" width="18%" height="22%" rx="4" fill="#bbf7d0" opacity="0.6"/>
                  <rect x="5%" y="45%" width="22%" height="14%" rx="4" fill="#dcfce7" opacity="0.5"/>
                  <rect x="72%" y="42%" width="20%" height="20%" rx="4" fill="#dcfce7" opacity="0.6"/>

                  {/* Blue (water) */}
                  <rect x="10%" y="10%" width="18%" height="28%" rx="6" fill="#bfdbfe" opacity="0.5"/>
                </svg>

                {/* Map pins */}
                <div className="absolute top-[38%] left-[28%] -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                      <MapPin size={18} className="text-white" fill="white" />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                  </div>
                </div>
                <div className="absolute top-[25%] left-[60%] -translate-x-1/2 -translate-y-1/2">
                  <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-md">
                    <MapPin size={13} className="text-white" />
                  </div>
                </div>
                <div className="absolute top-[55%] left-[75%] -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 rounded-full bg-accent/70 flex items-center justify-center shadow-md">
                    <MapPin size={11} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Property info card on map */}
              <div className="absolute bottom-4 left-4 bg-white rounded-2xl shadow-lg p-4 w-52">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=100&q=80" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">Highland Park</p>
                    <p className="text-xs text-gray-500">Nairobi</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">$3,50,700</span>
                  <span className="text-xs text-accent font-medium">• Available</span>
                </div>
              </div>

              {/* Search nearby button */}
              <div className="absolute top-4 right-4">
                <button className="flex items-center gap-2 bg-primary text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-lg hover:bg-primary-light transition-colors">
                  <MapPin size={12} />
                  Search Nearby
                </button>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5">
              Discover Properties with the Best Value
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md">
              From minimalist interiors to compact solutions, small spaces inspire big ideas, proving that you don't need much room.
            </p>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm hover:bg-primary-light hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transform transition-all">
              Find Nearest Properties
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
