"use client"

import { Users, Lightbulb, Handshake, Target } from "lucide-react"

const initiatives = [
  {
    icon: Users,
    title: "Youth Empowerment",
    description: "Mentoring and training programs for young legal professionals",
  },
  {
    icon: Lightbulb,
    title: "Legal Education",
    description: "Community workshops and awareness programs",
  },
  {
    icon: Handshake,
    title: "Pro Bono Work",
    description: "Free legal services for underprivileged communities",
  },
  {
    icon: Target,
    title: "Social Justice",
    description: "Advocacy for systemic legal reforms and equality",
  },
]

export default function CommunityLeadershipSection() {
  return (
    <section className="py-20 bg-[#0A1A2F] dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-5xl font-bold text-white mb-4">
            Community <span className="text-[#C9A86A]">Leadership</span>
          </h2>
          <p className="text-lg text-[#F5F5F5] max-w-2xl mx-auto">Commitment to justice extends beyond the courtroom</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className="p-6 bg-[#111827] dark:bg-[#1F2937] rounded-xl text-center border border-[#C9A86A]/30 hover:border-[#C9A86A] transition-colors hover:translate-y-[-8px] animate-in fade-in duration-700"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex justify-center mb-4">
                <initiative.icon className="text-[#C9A86A]" size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{initiative.title}</h3>
              <p className="text-[#F5F5F5]">{initiative.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
