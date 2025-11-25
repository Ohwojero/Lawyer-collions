"use client"

import { Award, Heart, Scale as Scales, Zap } from "lucide-react"

const values = [
  {
    icon: Scales,
    title: "Legal Excellence",
    description: "Mastery in complex legal matters with strategic precision and deep courtroom expertise.",
  },
  {
    icon: Heart,
    title: "Principled Integrity",
    description: "Unwavering ethical standards that guide every decision and client interaction.",
  },
  {
    icon: Award,
    title: "Champion for Justice",
    description: "Relentless pursuit of fair outcomes and advocacy for those who need it most.",
  },
  {
    icon: Zap,
    title: "Community Leadership",
    description: "Active engagement in social justice, mentorship, and community empowerment initiatives.",
  },
]

export default function ValuesSection() {
  return (
    <section className="py-24 bg-[#F9FAFB] dark:bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 -left-64 w-96 h-96 bg-[#C9A86A]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#0A1A2F]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-5xl md:text-6xl font-bold text-[#0A1A2F] dark:text-white mb-4">
            Principles That <span className="text-[#C9A86A]">Define</span> Our Practice
          </h2>
          <p className="text-xl text-[#0D0D0D]/70 dark:text-[#F5F5F5]/70 max-w-2xl mx-auto">
            Built on a foundation of integrity, justice, and service, delivering exceptional legal representation.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="group relative bg-white dark:bg-[#111827] rounded-2xl p-8 border border-[#E5E7EB] dark:border-[#1F2937] hover:border-[#C9A86A]/50 dark:hover:border-[#C9A86A]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#0A1A2F]/5 dark:hover:shadow-[#C9A86A]/10 animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A86A]/0 via-transparent to-transparent opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300"></div>

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-[#C9A86A]/15 group-hover:bg-[#C9A86A]/25 transition-colors">
                  <value.icon className="w-7 h-7 text-[#C9A86A]" />
                </div>

                <h3 className="text-2xl font-bold text-[#0A1A2F] dark:text-white">{value.title}</h3>
                <p className="text-[#0D0D0D]/70 dark:text-[#F5F5F5]/70 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
