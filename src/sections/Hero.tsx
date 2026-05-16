'use client'

import { ChevronDown, Search } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')`,
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      {/* Green tint top */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-32">
        {/* Welcome line (social icons removed) */}
        <div className="mb-4 animate-fade-in-up">
          <span className="text-white/60 text-sm font-medium">WELCOME -------------------</span>
        </div>

        {/* Headline */}
        <div className="max-w-2xl mb-6">
          <h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] animate-fade-in-up"
            style={{ animationDelay: '100ms', opacity: 0, animation: 'fadeInUp 0.7s ease-out 0.1s forwards' }}
          >
            Find Your Perfect Home,
            <br />
            Buy or Rent Today.
          </h1>
        </div>

        {/* Sub text */}
        <p
          className="text-white/70 text-sm max-w-xs leading-relaxed mb-10"
          style={{ opacity: 0, animation: 'fadeInUp 0.7s ease-out 0.3s forwards' }}
        >
          Discover premium properties tailored to your lifestyle. Explore thousands of homes for sale and rent in prime locations.
        </p>

        {/* Search Box */}
        <div
          className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 max-w-4xl"
          style={{ opacity: 0, animation: 'fadeInUp 0.7s ease-out 0.5s forwards' }}
        >
          <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Find the best place</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {/* Looking For */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Looking for</label>
              <div className="relative">
                <select className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:border-accent cursor-pointer pr-8">
                  <option>Enter type</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Villa</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Price */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Price</label>
              <div className="relative">
                <select className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:border-accent cursor-pointer pr-8">
                  <option>Price</option>
                  <option>$100k–$300k</option>
                  <option>$300k–$500k</option>
                  <option>$500k+</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Locations */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Locations:</label>
              <div className="relative">
                <select className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:border-accent cursor-pointer pr-8">
                  <option>Location</option>
                  <option>Nairobi</option>
                  <option>Mombasa</option>
                  <option>Nakuru</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Number of rooms */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-500">Number of rooms</label>
              <div className="relative">
                <select className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 bg-gray-50 focus:outline-none focus:border-accent cursor-pointer pr-8">
                  <option>2 Bedrooms</option>
                  <option>3 Bedrooms</option>
                  <option>4 Bedrooms</option>
                  <option>5+ Bedrooms</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            {/* Filter tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-500 font-medium">Filter:</span>
              {['City', 'House', 'Residential', 'Apartment'].map((f) => (
                <button
                  key={f}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-gray-200 text-gray-500 hover:border-accent hover:text-accent transition-colors bg-white"
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Search button */}
            <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-light hover:shadow-lg transition-all whitespace-nowrap">
              <Search size={15} />
              Search Properties
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown size={24} className="text-white/60" />
      </div>
    </section>
  )
}
