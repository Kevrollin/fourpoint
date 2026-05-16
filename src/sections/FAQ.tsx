'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What types of properties do you sell?',
    answer: 'We specialize in residential, commercial, and luxury properties, offering a wide range of options to suit every buyer\'s needs and preferences. We connect you with trusted lenders offering competitive mortgage options and financial advice. We arrange private showings for you to visit and evaluate properties before making a decision. Properties range across different price points, catering to various budgets and investment goals.',
    open: true,
  },
  {
    question: 'How do I know if a property is a good investment?',
    answer: 'Our team of expert agents provides comprehensive market analysis, including neighborhood trends, price history, and future growth projections to help you make an informed decision.',
  },
  {
    question: 'Do I need to hire a real estate agent?',
    answer: 'While not required, having a professional agent significantly simplifies the buying or selling process. Our agents are experienced negotiators who work to get you the best deal possible.',
  },
  {
    question: "What's the process for buying a property?",
    answer: 'The process involves searching for properties, scheduling viewings, making an offer, completing inspections, finalizing financing, and closing the deal. Our team guides you through every step.',
  },
  {
    question: 'Can I tour a property before purchasing?',
    answer: 'Absolutely! We arrange private showings at your convenience. You can also request virtual tours for properties you are interested in before committing to an in-person visit.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Title */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Frequently asked questions
            </h2>
          </div>

          {/* Right: Description */}
          <div className="flex items-start">
            <p className="text-gray-500 text-sm leading-relaxed">
              Our experts guide you in making informed investment decisions based on market insights. We handle residential, commercial, and luxury properties tailored to different preferences and budgets.
            </p>
          </div>
        </div>

        {/* Accordions */}
        <div className="mt-12 space-y-0 border-t border-gray-100">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-100">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full flex items-center justify-between py-5 text-left group"
              >
                <span className={`font-semibold text-sm md:text-base transition-colors ${
                  openIndex === index ? 'text-primary' : 'text-gray-800 group-hover:text-primary'
                }`}>
                  {faq.question}
                </span>
                <span className={`ml-4 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                  openIndex === index
                    ? 'bg-primary text-white rotate-180'
                    : 'bg-gray-100 text-gray-500 group-hover:bg-primary/10'
                }`}>
                  <ChevronDown size={15} />
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-60 opacity-100 pb-5' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                  {/* Property image in expanded FAQ (first item) */}
                  {index === 0 && (
                    <div className="rounded-xl overflow-hidden h-32">
                      <img
                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
                        alt="Property"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
