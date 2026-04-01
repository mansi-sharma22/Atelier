'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-28">
        {/* Page Header */}
        <section className="px-4 md:px-8 py-20 md:py-24 bg-black">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-6 text-white">Get In Touch</h1>
            <p className="text-gray-400 font-light">
              Have a question or inquiry? We&apos;d love to hear from you. Reach out to our team and we&apos;ll respond as soon as possible.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="px-4 md:px-8 py-20 md:py-28 bg-black">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-12">
              <div>
                <p className="text-xs tracking-widest text-gray-500 mb-4">EMAIL</p>
                <a href="mailto:hello@atelier.com" className="text-lg font-light text-white hover:text-gray-400 transition">
                  hello@atelier.com
                </a>
              </div>

              <div>
                <p className="text-xs tracking-widest text-gray-500 mb-4">PHONE</p>
                <a href="tel:+1234567890" className="text-lg font-light text-white hover:text-gray-400 transition">
                  +1 (234) 567-890
                </a>
              </div>

              <div>
                <p className="text-xs tracking-widest text-gray-500 mb-4">HEADQUARTERS</p>
                <p className="text-lg font-light text-gray-300 leading-relaxed">
                  123 Design Street<br />
                  New York, NY 10001<br />
                  United States
                </p>
              </div>

              <div>
                <p className="text-xs tracking-widest text-gray-500 mb-4">HOURS</p>
                <p className="text-lg font-light text-gray-300 leading-relaxed">
                  Monday — Friday: 10am — 6pm<br />
                  Saturday: 11am — 5pm<br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs tracking-widest text-gray-500 mb-3">NAME</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-3 border-b border-gray-700 bg-transparent text-white placeholder-gray-600 focus:outline-none focus:border-white transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs tracking-widest text-gray-500 mb-3">EMAIL</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-3 border-b border-gray-700 bg-transparent text-white placeholder-gray-600 focus:outline-none focus:border-white transition"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs tracking-widest text-gray-500 mb-3">SUBJECT</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-3 border-b border-gray-700 text-white focus:outline-none focus:border-white transition bg-transparent"
                  >
                    <option value="" className="bg-black text-white">Select a subject</option>
                    <option value="customer-service" className="bg-black text-white">Customer Service</option>
                    <option value="inquiry" className="bg-black text-white">General Inquiry</option>
                    <option value="wholesale" className="bg-black text-white">Wholesale</option>
                    <option value="press" className="bg-black text-white">Press</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs tracking-widest text-gray-500 mb-3">MESSAGE</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-0 py-3 border-b border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-white transition resize-none bg-transparent"
                    placeholder="Your message"
                  />
                </div>

                <div className="pt-8">
                  <button
                    type="submit"
                    className="px-12 py-3 border border-white text-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                  >
                    {submitted ? 'MESSAGE SENT' : 'SEND'}
                  </button>
                </div>

                {submitted && (
                  <p className="text-sm text-gray-600 text-center">
                    Thank you for reaching out. We&apos;ll be in touch soon.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
