import Navbar from '@/components/Navbar'
import Hero from '@/sections/Hero'
import Features from '@/sections/Features'
import Stats from '@/sections/Stats'
import MapSection from '@/sections/MapSection'
import PremierHouses from '@/sections/PremierHouses'
import FAQ from '@/sections/FAQ'
import Testimonials from '@/sections/Testimonials'
import CTA from '@/sections/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PremierHouses />
      <Features />
      <Stats />
      <MapSection />
      <FAQ />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
