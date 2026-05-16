'use client'

import { useState, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'

const houses = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '123 Westlands Lane, Nairobi',
    price: '$3,30,700.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '789 Diani Beach Road, Mombasa',
    price: '$2,49080.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '333 Lakeside Avenue, Kisumu',
    price: '$4,34,765.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '123 Kilimani Road, Nairobi',
    price: '$3,30,700.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '789 Tudor Beach Road, Mombasa',
    price: '$2,49089.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80',
    title: 'The Pinnacle at Highland Park',
    address: '333 Flamingo Hill Road, Nakuru',
    price: '$4,34,765.00',
    beds: 5,
    baths: 2,
    tag: 'For Sale',
  },
]

export default function PremierHouses() {
  const scrollContainer = useRef<HTMLDivElement>(null)

  return (
    <section id="properties" className="py-6 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
              Explore our premier houses
            </h2>
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors whitespace-nowrap px-4 py-2 rounded-xl border border-primary/20 hover:border-primary/40 hover:bg-primary/5">
            See All Properties
            <ArrowRight size={15} />
          </button>
        </div>

        <p className="text-gray-500 text-sm mb-10 max-w-xl">
          Each listing offers unique features, exceptional quality, and prime locations, ensuring an inclusive living experience.
        </p>

        {/* Carousel */}
        <div className="relative">
          {/* Hidden scrollbar container with scroll hint */}
          <div
            ref={scrollContainer}
            className="overflow-x-auto scrollbar-hide"
            style={{
              scrollBehavior: 'smooth',
              msOverflowStyle: 'none',
              scrollbarWidth: 'none',
            }}
          >
            <style>{`
              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            
            <div className="flex gap-3 sm:gap-6 pb-4">
              {houses.map((house) => (
                <div key={house.id} className="flex-shrink-0 w-4/5 sm:w-1/2 lg:w-1/3">
                  <PropertyCard {...house} />
                </div>
              ))}
            </div>
          </div>

          {/* Floating scroll hint - right side */}
          <div className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 items-center gap-2 text-sm text-gray-500 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-full shadow-md">
            <span>Scroll</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
