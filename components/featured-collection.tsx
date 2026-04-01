'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function FeaturedCollection() {
  return (
    <section className="w-full bg-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative h-80 md:h-[500px]">
            <Image
              src="/images/collection-1.jpg"
              alt="Signature Collection"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-xs tracking-widest text-gray-500 mb-4">THE STORY</p>
              <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white text-balance">
                Curated for the Modern Minimalist
              </h2>
            </div>
            
            <p className="text-gray-300 leading-relaxed font-light">
              Each piece in our signature collection is thoughtfully designed with an emphasis on quality, sustainability, and timeless elegance. We believe in creating garments that transcend seasonal trends and become cherished wardrobe staples.
            </p>

            <p className="text-gray-300 leading-relaxed font-light">
              Our commitment to ethical production and premium materials ensures that every item tells a story of craftsmanship and care.
            </p>

            <Link 
              href="/collections"
              className="inline-block px-10 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              VIEW COLLECTION
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
