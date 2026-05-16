'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About Us', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Contact Us', href: '#contact-form' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <img src="/logo.svg" alt="FourPoint Realty" className="w-8 h-8 object-contain" />
            <span className={`font-bold text-lg tracking-tight transition-colors ${
              scrolled ? 'text-primary' : 'text-white'
            }`}>
              FourPoint Realty
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-white/10 ${
                  scrolled ? 'text-gray-700 hover:text-primary hover:bg-gray-50' : 'text-white/90 hover:text-white'
                } ${link.label === 'Home' ? (scrolled ? 'bg-gray-100 text-primary font-semibold' : 'bg-white/20 text-white font-semibold') : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className="px-5 py-2 bg-accent text-white rounded-full text-sm font-semibold hover:bg-accent-green hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5 transform transition-all"
            >
              Sign Up
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-gray-700' : 'text-white'}`}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } bg-white shadow-lg`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 px-5 py-3 bg-accent text-white rounded-xl text-sm font-semibold text-center hover:bg-primary transition-colors"
          >
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  )
}
