'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' })
    alert('Thank you! We will get back to you soon.')
  }

  return (
    <section id="contact-form" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/70 to-primary/60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!showForm ? (
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Ready to Make Your Dream Property a Reality?
            </h2>
            <p className="text-white/75 text-sm leading-relaxed mb-8 max-w-md mx-auto">
              Explore a curated selection of properties that align with your needs and goals.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary rounded-xl font-semibold text-sm hover:bg-gray-50 hover:shadow-xl hover:-translate-y-0.5 transform transition-all"
            >
              Get in Touch
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <button
              onClick={() => setShowForm(false)}
              className="text-white text-sm mb-6 hover:text-white/80 transition-colors"
            >
              ← Back
            </button>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Get in Touch</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+254 712 345 678"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Tell us about your property needs..."
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/90 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-white text-primary rounded-lg font-semibold text-sm hover:bg-gray-50 transition-all transform hover:-translate-y-0.5 shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
