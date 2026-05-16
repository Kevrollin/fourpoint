'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sajibur Rahman',
    role: 'UI/UX Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    text: 'Working with this team was a pleasure. They understood our vision and helped us find a property that exceeded our expectations. We couldn\'t have done it without them!',
  },
  {
    id: 2,
    name: 'Emily Johnson',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    text: 'The FourPoint Realty team made our home buying process seamless and stress-free. Their knowledge of the Kenyan market helped us find our dream home at a great price.',
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Investment Analyst',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    text: 'Exceptional service from start to finish. The team\'s expertise in the luxury property market ensured we got the best value for our investment.',
  },
]

const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            What our clients say<br />about us
          </h2>

          <div className="flex items-center gap-3">
            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {avatars.map((avatar, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                  <img src={avatar} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">More than 500+</p>
              <p className="text-xs text-gray-500">Client Reviews</p>
            </div>
          </div>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Client image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden h-72 md:h-96 shadow-xl">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-full h-full object-cover object-top transition-all duration-500"
                />
              </div>
              {/* Navigation on image */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft size={16} className="text-gray-700" />
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full bg-primary shadow-lg flex items-center justify-center hover:bg-primary-light transition-colors"
                >
                  <ChevronRight size={16} className="text-white" />
                </button>
              </div>
            </div>

            {/* Review content */}
            <div className="relative">
              {/* Quote icon */}
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Quote size={22} className="text-white" fill="white" />
              </div>

              <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed font-medium mb-6 transition-all duration-500">
                "{testimonials[current].text}"
              </blockquote>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{testimonials[current].name}</p>
                  <p className="text-sm text-gray-500">{testimonials[current].role}</p>
                </div>

                {/* Dots */}
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`transition-all duration-300 rounded-full ${
                        i === current ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-gray-200 hover:bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
