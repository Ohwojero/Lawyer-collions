"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Chief Adekunle",
    role: "Business Executive",
    image: "/professional-portrait.jpg",
    text: "Barr. Collins provided exceptional legal guidance that transformed my business. His integrity and expertise are unmatched.",
  },
  {
    name: "Dr. Folake Okonkwo",
    role: "Social Rights Advocate",
    image: "/professional-woman-portrait.jpg",
    text: "His commitment to human rights advocacy has been instrumental in our community development initiatives.",
  },
  {
    name: "Mr. Jide Afolabi",
    role: "Legal Colleague",
    image: "/professional-man-portrait.jpg",
    text: "A principled leader who elevates the entire legal profession through his dedication to justice and excellence.",
  },
  {
    name: "Mrs. Amara Nwosu",
    role: "Community Leader",
    image: "/professional-woman-portrait-2.jpg",
    text: "Barr. Collins goes beyond legal services—he genuinely cares about his clients and the community.",
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [autoplay])

  return (
    <section id="testimonials" className="py-20 bg-[#F9FAFB] dark:bg-[#111827]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-5xl font-bold text-[#0A1A2F] dark:text-white mb-4">What Clients Say</h2>
        </div>

        <div className="relative" onMouseEnter={() => setAutoplay(false)} onMouseLeave={() => setAutoplay(true)}>
          <div className="bg-white dark:bg-[#1F2937] rounded-xl p-12 shadow-lg border-l-4 border-[#C9A86A] transition-all duration-500">
            <div className="flex gap-4 mb-6">
              <Quote className="text-[#C9A86A]" size={32} />
            </div>

            <p className="text-xl text-[#0D0D0D] dark:text-[#F5F5F5] mb-8 leading-relaxed italic">
              "{testimonials[current].text}"
            </p>

            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].image || "/placeholder.svg"}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-[#0A1A2F] dark:text-white">{testimonials[current].name}</h4>
                <p className="text-[#0D0D0D] dark:text-[#F5F5F5]">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="absolute -left-6 top-1/2 -translate-y-1/2 p-2 bg-[#0A1A2F] dark:bg-[#C9A86A] text-white dark:text-[#0A1A2F] rounded-full hover:shadow-lg transition"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
            className="absolute -right-6 top-1/2 -translate-y-1/2 p-2 bg-[#0A1A2F] dark:bg-[#C9A86A] text-white dark:text-[#0A1A2F] rounded-full hover:shadow-lg transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition ${
                i === current ? "bg-[#C9A86A] w-8" : "bg-[#0A1A2F] dark:bg-[#F5F5F5]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
