'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="w-full bg-gray-950 py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 md:px-8">
        <div className="text-center space-y-8">
          <div>
            <p className="text-xs tracking-widest text-gray-500 mb-4">STAY INFORMED</p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white">
              Subscribe to Our Journal
            </h2>
          </div>
          
          <p className="text-gray-400 font-light leading-relaxed max-w-lg mx-auto">
            Receive curated updates about new collections, editorial features, and exclusive offerings delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mt-8">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 border border-gray-700 bg-gray-900 text-white placeholder-gray-600 focus:outline-none focus:border-white transition"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-black text-sm tracking-widest hover:bg-gray-200 transition-all duration-300"
            >
              {submitted ? 'THANK YOU' : 'SUBSCRIBE'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
