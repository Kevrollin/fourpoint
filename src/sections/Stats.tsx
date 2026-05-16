'use client'

const stats = [
  { value: '100%', label: 'Satisfaction Clients' },
  { value: '500+', label: 'Property Sells' },
  { value: '150+', label: 'Countries & Cities' },
  { value: '2,00+', label: 'Positive Reviews' },
]

export default function Stats() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center py-6 ${
                index < stats.length - 1 ? 'lg:border-r border-gray-100' : ''
              }`}
            >
              <span className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-1">
                {stat.value}
              </span>
              <span className="text-sm text-gray-500 font-medium text-center">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
