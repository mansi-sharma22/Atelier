'use client'

import Image from 'next/image'
import { useState } from 'react'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Silk Dress',
    price: 680,
    image: '/images/product-1.jpg',
  },
  {
    id: 2,
    name: 'Linen Blazer',
    price: 620,
    image: '/images/product-2.jpg',
  },
  {
    id: 3,
    name: 'Leather Bag',
    price: 890,
    image: '/images/product-3.jpg',
  },
  {
    id: 4,
    name: 'Tailored Trousers',
    price: 540,
    image: '/images/product-4.jpg',
  },
  {
    id: 5,
    name: 'Cashmere Turtleneck',
    price: 420,
    image: '/images/product-5.jpg',
  },
  {
    id: 6,
    name: 'Designer Sunglasses',
    price: 380,
    image: '/images/product-6.jpg',
  },
]

export default function ProductGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl">
        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 px-4 md:px-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Product Image Container */}
              <div className="relative w-full aspect-[3/4] bg-gray-900 overflow-hidden mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <h4 className="text-sm font-light tracking-wide text-white">
                  {product.name}
                </h4>
                <p className="text-sm text-gray-400">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
