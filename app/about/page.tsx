'use client'

import Image from 'next/image'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-28">
        {/* Hero Section */}
        <section className="relative w-full h-80 md:h-[500px] overflow-hidden">
          <Image
            src="/images/about-editorial.jpg"
            alt="ATELIER Studio"
            fill
            className="object-cover"
          />
        </section>

        {/* Story & Image */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-black">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs tracking-widest text-gray-500 mb-4">OUR STORY</p>
                <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-8">
                  Timeless Luxury
                </h1>
                <p className="text-gray-300 font-light leading-relaxed mb-6 text-lg">
                  ATELIER creates garments for those who understand that true luxury transcends trends. Each piece is an investment in quality, craftsmanship, and the art of refined dressing.
                </p>
                <p className="text-gray-400 font-light leading-relaxed">
                  We believe in the power of simplicity—garments that speak through their construction, materials, and timeless design rather than fleeting aesthetics.
                </p>
              </div>
              <div className="relative h-96 md:h-[500px] overflow-hidden">
                <Image
                  src="/images/about-craftsmanship.jpg"
                  alt="Craftsmanship"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-gray-950">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <p className="text-sm font-light text-white mb-3">Craftsmanship</p>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Meticulous attention to detail in every stitch.
                </p>
              </div>
              <div>
                <p className="text-sm font-light text-white mb-3">Materials</p>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Only the finest natural fibers and leathers.
                </p>
              </div>
              <div>
                <p className="text-sm font-light text-white mb-3">Durability</p>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Pieces designed to last for years, not seasons.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-black">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6 text-white">
              Discover Our Collections
            </h2>
            <p className="text-gray-400 font-light mb-8">
              Explore our latest pieces and experience the ATELIER difference.
            </p>
            <Link
              href="/collections"
              className="inline-block px-12 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              SHOP NOW
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
