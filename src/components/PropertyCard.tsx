'use client'

import { BedDouble, Bath, MapPin } from 'lucide-react'

interface PropertyCardProps {
  image: string
  title: string
  address: string
  price: string
  beds: number
  baths: number
  tag?: string
}

export default function PropertyCard({ image, title, address, price, beds, baths, tag = 'For Sale' }: PropertyCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-lg">
            {tag}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Beds & Baths */}
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <BedDouble size={13} />
            <span>{beds} Bedrooms</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <Bath size={13} />
            <span>{baths} Bathroom</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Price */}
        <p className="font-bold text-base text-gray-900 mb-2">{price}</p>

        {/* Address */}
        <div className="flex items-center gap-1 text-gray-400 text-xs">
          <MapPin size={11} />
          <span>{address}</span>
        </div>
      </div>
    </div>
  )
}
