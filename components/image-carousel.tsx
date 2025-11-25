"use client"

import Image from "next/image"
import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  {
    src: "/professional-man-portrait.jpg",
    title: "Experienced Lawyer",
    description: "Dedicated legal advocacy and representation",
  },
  {
    src: "/professional-woman-portrait.jpg",
    title: "Expert Legal Counsel",
    description: "Championing justice with integrity and excellence",
  },
  {
    src: "/courtroom-legal-setting.jpg",
    title: "Courtroom Excellence",
    description: "Committed advocacy in justice pursuit",
  },
]

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  useEffect(() => {
    if (!autoplay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [autoplay])

  return (
    <section className="py-16 bg-white dark:bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-[#0A1A2F] dark:text-white mb-12 text-center animate-in fade-in duration-700">
          Professional Highlights
        </h2>

        <div
          className="relative h-[36rem] rounded-xl overflow-hidden shadow-2xl"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <div className="absolute inset-0 transition-opacity duration-500">
            <Image
              src={images[current].src || "/placeholder.svg"}
              alt={images[current].title}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
              <h3 className="text-2xl font-bold text-white mb-2">{images[current].title}</h3>
              <p className="text-[#F5F5F5]">{images[current].description}</p>
            </div>
          </div>

          <button
            onClick={() => setCurrent((prev) => (prev - 1 + images.length) % images.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#0A1A2F]/80 text-white rounded-full hover:bg-[#0A1A2F] transition"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={() => setCurrent((prev) => (prev + 1) % images.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#0A1A2F]/80 text-white rounded-full hover:bg-[#0A1A2F] transition"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition ${i === current ? "bg-[#C9A86A] w-8" : "bg-white/50"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
