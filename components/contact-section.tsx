"use client"

import type React from "react"

import { Mail, Phone, Send } from "lucide-react"
import { useState } from "react"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-5xl font-bold text-[#0A1A2F] dark:text-white mb-4">Get in Touch</h2>
          <p className="text-lg text-[#0D0D0D] dark:text-[#F5F5F5]">Ready to discuss your legal needs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="flex gap-4">
              <Mail className="text-[#C9A86A] flex-shrink-0" size={32} />
              <div>
                <h3 className="font-semibold text-[#0A1A2F] dark:text-white mb-1">Email</h3>
                <a
                  href="mailto:contact@barrcollinslegal.com"
                  className="text-[#0D0D0D] dark:text-[#F5F5F5] hover:text-[#C9A86A]"
                >
                  contact@barrcollinslegal.com
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="text-[#C9A86A] flex-shrink-0" size={32} />
              <div>
                <h3 className="font-semibold text-[#0A1A2F] dark:text-white mb-1">Phone</h3>
                <a href="tel:+234800000000" className="text-[#0D0D0D] dark:text-[#F5F5F5] hover:text-[#C9A86A]">
                  +234 (800) 000-0000
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-[#C9A86A] flex-shrink-0 mt-1">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A1A2F] dark:text-white mb-1">Office</h3>
                <p className="text-[#0D0D0D] dark:text-[#F5F5F5]">
                  123 Justice Avenue
                  <br />
                  Lagos, Nigeria 100001
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-1000">
            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] dark:text-white mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] rounded-lg focus:border-[#C9A86A] focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/30 text-[#0D0D0D] dark:text-white transition"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] dark:text-white mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] rounded-lg focus:border-[#C9A86A] focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/30 text-[#0D0D0D] dark:text-white transition"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] dark:text-white mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] rounded-lg focus:border-[#C9A86A] focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/30 text-[#0D0D0D] dark:text-white transition"
                placeholder="+234 (XXX) XXX-XXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0A1A2F] dark:text-white mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] rounded-lg focus:border-[#C9A86A] focus:outline-none focus:ring-2 focus:ring-[#C9A86A]/30 text-[#0D0D0D] dark:text-white transition"
                placeholder="Tell us about your legal inquiry..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A86A] text-[#0A1A2F] font-semibold rounded-lg hover:shadow-lg hover:shadow-[#C9A86A]/30 transition-all duration-300 hover:scale-105"
            >
              <Send size={20} />
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-center animate-in fade-in duration-300">
                Thank you! We'll be in touch soon.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
