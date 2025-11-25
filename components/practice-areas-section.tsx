"use client"

import { Scale as Scales, Building2, Home, Heart, Shield, FileText } from "lucide-react"

const practiceAreas = [
  {
    icon: Scales,
    title: "Litigation",
    description: "Expert courtroom advocacy and dispute resolution",
  },
  {
    icon: Building2,
    title: "Corporate & Commercial Law",
    description: "Strategic business counsel and transactions",
  },
  {
    icon: Home,
    title: "Property & Real Estate",
    description: "Comprehensive real estate legal services",
  },
  {
    icon: Heart,
    title: "Family Law",
    description: "Compassionate guidance in family matters",
  },
  {
    icon: Shield,
    title: "Human Rights",
    description: "Advocacy for justice and equality",
  },
  {
    icon: FileText,
    title: "Contract Advisory",
    description: "Precise contract drafting and negotiation",
  },
]

export default function PracticeAreasSection() {
  return (
    <section id="practice" className="py-20 bg-white dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-5xl font-bold text-[#0A1A2F] dark:text-white mb-4">Practice Areas</h2>
          <p className="text-lg text-[#0D0D0D] dark:text-[#F5F5F5] max-w-2xl mx-auto">
            Comprehensive legal expertise across multiple domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.map((area, index) => (
            <div
              key={index}
              className="group relative h-full overflow-hidden rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-[#F9FAFB] dark:bg-[#111827] p-8 transition-all duration-300 hover:border-[#C9A86A] dark:hover:border-[#C9A86A] hover:shadow-lg hover:shadow-[#C9A86A]/20 dark:hover:shadow-[#C9A86A]/10"
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C9A86A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-4">
                  <area.icon
                    className="text-[#C9A86A] group-hover:text-[#D4B896] transition-colors duration-300"
                    size={40}
                  />
                </div>
                <h3 className="text-2xl font-bold text-[#0A1A2F] dark:text-white mb-3 group-hover:text-[#C9A86A] dark:group-hover:text-[#D4B896] transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-[#0D0D0D] dark:text-[#F5F5F5] leading-relaxed text-sm">{area.description}</p>

                {/* Bottom accent line */}
                <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-[#1F2937] group-hover:border-[#C9A86A] transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
