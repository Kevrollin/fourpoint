'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin, ArrowRight } from 'lucide-react'

const properties = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
    title: 'Modern Family Villa',
    location: 'Highland Park, NY',
    price: '$250K',
    tag: 'For Sale',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
    title: 'Luxury Estate',
    location: 'Beverly Hills, CA',
    price: '$450K',
    tag: 'For Sale',
  },
]

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text + Property Image */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8">
              Your primary home might begin to feel left out.
            </h2>

            {/* Main property image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
                  alt="Featured property"
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -top-3 right-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" fill="#1a5c3a" opacity="0.2"/>
                    <circle cx="8" cy="8" r="3" fill="#1a5c3a"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Each listing offers</p>
                  <p className="text-xs font-semibold text-gray-700">unique features</p>
                </div>
              </div>

              {/* Navigation arrows */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <ChevronLeft size={15} className="text-gray-600" />
                </button>
                <button className="w-8 h-8 rounded-full bg-primary shadow-md flex items-center justify-center hover:bg-primary-light transition-colors">
                  <ChevronRight size={15} className="text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Feature Card */}
          <div className="flex flex-col gap-6">
            {/* Top right text */}
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs ml-auto text-right">
              Each listing offers unique features, exceptional quality and prime locations.
            </p>

            {/* Feature Card */}
            <div className="bg-primary rounded-2xl p-6 text-white relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-24 h-24 rounded-full border-2 border-white" />
                <div className="absolute bottom-2 left-8 w-16 h-16 rounded-full border border-white" />
              </div>

              <h3 className="font-display text-2xl font-bold mb-3 relative z-10">
                Big things can happen in small spaces
              </h3>
              <p className="text-white/75 text-sm leading-relaxed mb-4 relative z-10">
                "With thoughtful design and smart organization, you can maximize every inch, making room for creativity."
              </p>

              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-white/60 text-xs mb-1">Pricing Start at</p>
                  <p className="font-bold text-xl text-accent-green">$250K</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-sm font-medium hover:bg-white/30 transition-colors border border-white/20">
                  Explore Property
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Secondary Property Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=600&q=80"
                alt="Property"
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                <MapPin size={12} className="text-accent-green" />
                <span className="text-white text-xs font-medium">Prime Location</span>
              </div>
              <div className="absolute top-3 left-3">
                <span className="bg-accent text-white text-xs font-semibold px-2 py-1 rounded-lg">Details</span>
              </div>
            </div>

            {/* Small description */}
            <p className="text-sm text-gray-500 leading-relaxed">
              "Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
