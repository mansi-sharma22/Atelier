'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function Cart() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-28">
        {/* Page Header */}
        <section className="px-4 md:px-8 py-16 md:py-20 bg-black border-b border-gray-800">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-light tracking-tight">Shopping Cart</h1>
          </div>
        </section>

        {/* Empty Cart Message */}
        <section className="px-4 md:px-8 py-32 bg-black">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-500 font-light text-lg mb-8">
              Your cart is currently empty
            </p>
            <Link
              href="/"
              className="inline-block px-12 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </section>

        {/* Cart Summary Section (Hidden when empty) */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-black hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-light tracking-tight mb-8">Items</h2>
                <div className="space-y-8 border-b border-gray-800 pb-8">
                  {/* Cart Item - Template */}
                  <div className="flex gap-8">
                    <div className="flex-shrink-0 w-24 h-32 bg-gray-800 rounded" />
                    <div className="flex-1">
                      <h3 className="text-lg font-light text-white">Product Name</h3>
                      <p className="text-sm text-gray-500 mt-1">Size: M</p>
                      <p className="text-sm text-gray-500">Quantity: 1</p>
                      <p className="text-lg font-light text-white mt-4">$680</p>
                      <button className="mt-4 text-xs text-gray-400 hover:text-white transition">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cart Summary */}
              <div>
                <div className="bg-gray-950 p-8 sticky top-32">
                  <h2 className="text-lg font-light tracking-tight mb-8">Order Summary</h2>
                  <div className="space-y-4 border-b border-gray-800 pb-8 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="text-white">$680</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Shipping</span>
                      <span className="text-white">$0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Tax</span>
                      <span className="text-white">$54.40</span>
                    </div>
                  </div>
                  <div className="flex justify-between text-lg font-light mb-8">
                    <span>Total</span>
                    <span>$734.40</span>
                  </div>
                  <button className="w-full px-8 py-4 bg-white text-black text-sm tracking-widest hover:bg-gray-200 transition-all duration-300 mb-4">
                    PROCEED TO CHECKOUT
                  </button>
                  <Link
                    href="/"
                    className="block text-center text-xs text-gray-400 hover:text-white transition"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
