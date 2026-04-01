'use client'

import Image from 'next/image'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Link from 'next/link'

const collections = [
  {
    id: 1,
    name: 'Spring Essentials',
    description: 'Curated lightweight pieces designed with refined elegance for the season. Premium linens, silks, and breathable fabrics that transition seamlessly from day to evening.',
    fullDescription: 'Our Spring Essentials collection celebrates the art of minimalism through carefully selected pieces. Each garment is crafted from the finest natural materials, featuring clean lines and sophisticated details that elevate any wardrobe.',
    image: '/images/collection-spring.jpg',
    products: 24,
    featured: ['Linen Blazer', 'Silk Camisole', 'Tailored Trousers', 'Minimal Dress']
  },
  {
    id: 2,
    name: 'Winter Collection',
    description: 'Premium layering pieces designed for refined comfort. Luxurious knitwear, structured outerwear, and elegant evening wear in rich, timeless colors.',
    fullDescription: 'The Winter Collection showcases our commitment to quality and craftsmanship. Featuring premium cashmere, wool, and leather, each piece is designed to layer beautifully while maintaining an effortless silhouette.',
    image: '/images/collection-winter.jpg',
    products: 32,
    featured: ['Cashmere Coat', 'Wool Sweater', 'Leather Jacket', 'Evening Gown']
  },
  {
    id: 3,
    name: 'Contemporary Classics',
    description: 'Timeless pieces that define modern luxury. Investment pieces engineered for longevity and versatility across seasons.',
    fullDescription: 'Our Contemporary Classics collection represents the pinnacle of thoughtful design. These are the pieces you&apos;ll reach for again and again—carefully engineered for timelessness and designed to become cherished wardrobe staples.',
    image: '/images/collection-classics.jpg',
    products: 28,
    featured: ['Essential Blazer', 'Perfect White Shirt', 'Black Trousers', 'Premium Leather Bag']
  },
]

export default function Collections() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-28">
        {/* Page Header */}
        <section className="px-4 md:px-8 py-20 md:py-24 bg-black">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6 text-white">Collections</h1>
            <p className="text-gray-400 font-light max-w-2xl mx-auto">
              Explore our carefully curated collections, each telling its own story of refined craftsmanship and timeless design.
            </p>
          </div>
        </section>

        {/* Collections Grid */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-black">
          <div className="max-w-7xl mx-auto space-y-24">
            {collections.map((collection) => (
              <div key={collection.id} className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                {collection.id % 2 === 0 ? (
                  <>
                    {/* Image */}
                    <div className="relative h-96 md:h-[600px] overflow-hidden">
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        className="object-cover"
                        priority={collection.id === 1}
                      />
                    </div>
                    {/* Text First on Even */}
                    <div className="space-y-8">
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-4">COLLECTION</p>
                        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">
                          {collection.name}
                        </h2>
                      </div>
                      <p className="text-gray-300 font-light leading-relaxed text-lg">
                        {collection.fullDescription}
                      </p>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-4">FEATURED ITEMS</p>
                        <ul className="space-y-2">
                          {collection.featured.map((item, idx) => (
                            <li key={idx} className="text-gray-400 font-light">• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center gap-6 pt-4">
                        <p className="text-sm text-gray-500 tracking-widest">{collection.products} PIECES</p>
                        <Link
                          href="#"
                          className="px-10 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                        >
                          SHOP COLLECTION
                        </Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Image */}
                    <div className="relative h-96 md:h-[600px] overflow-hidden">
                      <Image
                        src={collection.image}
                        alt={collection.name}
                        fill
                        className="object-cover"
                        priority={collection.id === 1}
                      />
                    </div>
                    {/* Text */}
                    <div className="space-y-8">
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-4">COLLECTION</p>
                        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">
                          {collection.name}
                        </h2>
                      </div>
                      <p className="text-gray-300 font-light leading-relaxed text-lg">
                        {collection.fullDescription}
                      </p>
                      <div>
                        <p className="text-xs tracking-widest text-gray-500 mb-4">FEATURED ITEMS</p>
                        <ul className="space-y-2">
                          {collection.featured.map((item, idx) => (
                            <li key={idx} className="text-gray-400 font-light">• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center gap-6 pt-4">
                        <p className="text-sm text-gray-500 tracking-widest">{collection.products} PIECES</p>
                        <Link
                          href="#"
                          className="px-10 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                        >
                          SHOP COLLECTION
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-gray-950">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6 text-white">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-gray-400 font-light mb-8">
              Our team is here to help you find the perfect piece. Get in touch with us.
            </p>
            <Link
              href="/contact"
              className="inline-block px-12 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              CONTACT US
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
