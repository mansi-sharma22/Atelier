'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black border-b border-gray-800 z-50">
      <div className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between md:justify-center relative">
        {/* Left Navigation - Hidden on Mobile */}
        <div className="hidden md:flex gap-12 absolute left-6 text-sm tracking-widest font-light text-white">
          <Link href="/collections" className="hover:text-gray-400 transition">Collections</Link>
          <Link href="/about" className="hover:text-gray-400 transition">About</Link>
        </div>

        {/* Centered Logo */}
        <Link href="/" className="text-center">
          <h1 className="text-xl font-light tracking-widest text-white">
            ATELIER
          </h1>
          <p className="text-xs tracking-wider text-gray-500 mt-0.5">
            LUXURY FASHION
          </p>
        </Link>

        {/* Right Navigation - Hidden on Mobile */}
        <div className="hidden md:flex gap-12 absolute right-6 text-sm tracking-widest font-light text-white">
          <Link href="/contact" className="hover:text-gray-400 transition">Contact</Link>
          <Link href="/cart" className="hover:text-gray-400 transition">Cart</Link>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden ml-auto text-white hover:text-gray-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  )
}
