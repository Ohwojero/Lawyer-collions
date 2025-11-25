"use client"

import { CheckCircle2 } from "lucide-react"

const values = [
  { title: "Integrity", description: "Unwavering commitment to ethical practice" },
  { title: "Justice", description: "Relentless pursuit of fair outcomes" },
  { title: "Service", description: "Dedicated to community empowerment" },
  { title: "Excellence", description: "Highest standards in legal representation" },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#F9FAFB] dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
            <h2 className="text-5xl font-bold text-[#0A1A2F] dark:text-white leading-tight">
              About <span className="text-[#C9A86A]">Barr. Collins</span>
            </h2>

            <p className="text-lg text-[#0D0D0D] dark:text-[#F5F5F5] leading-relaxed">
              A distinguished legal mind with decades of experience in pursuing justice and upholding the rule of law.
              Known for principled leadership, Barr. Collins combines rigorous legal expertise with an unwavering
              commitment to fairness and community development.
            </p>

            <p className="text-lg text-[#0D0D0D] dark:text-[#F5F5F5] leading-relaxed">
              Beyond the courtroom, Barr. Collins is an advocate for social justice, mentoring young legal professionals
              and actively championing human rights initiatives throughout the community.
            </p>

            <div className="pt-4 space-y-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 animate-in fade-in duration-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle2 className="text-[#C9A86A] mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-[#0A1A2F] dark:text-white">{value.title}</h3>
                    <p className="text-[#0D0D0D] dark:text-[#F5F5F5]">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-full flex items-center justify-center animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/whatsapp-20image-202025-11-23-20at-207.jpeg"
                alt="Barr. Osagu Collins professional portrait"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#C9A86A]/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
