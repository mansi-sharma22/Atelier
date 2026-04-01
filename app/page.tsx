'use client'

import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import ProductGrid from '@/components/product-grid'
import FeaturedCollection from '@/components/featured-collection'
import Newsletter from '@/components/newsletter'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="pt-24">
        <Hero />
      
      <section className="py-24 px-4 md:px-8 lg:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-center mb-2 text-white">New Arrivals</h2>
          <p className="text-center text-gray-400 mb-20 font-light text-lg">Curated pieces for the discerning eye</p>
          <ProductGrid />
        </div>
      </section>

      <FeaturedCollection />
      <Newsletter />
      </div>
      <Footer />
    </div>
  )
}
