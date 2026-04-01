'use client'

import Image from 'next/image'

export default function Hero() {
  return (
    <section className="w-full bg-black">
      <div className="mx-auto max-w-full">
        {/* Hero Image - Full Width */}
        <div className="relative w-full h-96 md:h-[700px] bg-gray-900 overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Editorial fashion collection"
            fill
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Headline */}
        <div className="px-6 py-20 md:py-32 flex items-center justify-center bg-black">
          <div className="max-w-4xl text-center space-y-6">
            <h2 className="text-5xl md:text-7xl font-light tracking-tight text-white text-balance leading-tight">
              The Art of Refinement
            </h2>
            <p className="text-sm md:text-base text-gray-400 tracking-widest font-light">
              SPRING / SUMMER 2025 COLLECTION
            </p>
            <button className="mt-8 px-12 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300">
              EXPLORE
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
