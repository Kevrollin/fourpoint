'use client'

const footerLinks = {
  company: [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Properties', href: '#properties' },
    { label: 'Services', href: '#services' },
  ],
  discover: [
    { label: 'Gallery', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Contact', href: '#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Top section – brand + tagline */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.svg" alt="FourPoint Realty" className="w-10 h-10 object-contain" />
                <span className="font-bold text-xl">FourPoint Realty</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                Kenya's Premier Real Estate<br />Experience
              </h3>
              <p className="text-gray-400 text-sm mt-4">
                Westlands, Nairobi,<br />Kenya
              </p>
              <p className="text-gray-400 text-sm mt-1">+254 722 123 456</p>
            </div>

            {/* Company links */}
            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</p>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-gray-400 text-sm hover:text-accent transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Discover links */}
            <div>
              <p className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Discover</p>
              <ul className="space-y-3">
                {footerLinks.discover.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-gray-400 text-sm hover:text-accent transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2025 FourPoint Realty. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
