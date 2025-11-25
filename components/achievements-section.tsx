"use client"

import { useEffect, useState } from "react"

const achievements = [
  { value: 25, label: "Years of Experience", suffix: "+" },
  { value: 500, label: "Cases Successfully Handled", suffix: "+" },
  { value: 50, label: "Community Programs", suffix: "+" },
  { value: 10000, label: "People Impacted", suffix: "+" },
]

function CountUpNumber({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = end / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(interval)
  }, [end])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function AchievementsSection() {
  return (
    <section className="py-20 bg-[#0A1A2F] dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-in fade-in duration-700">
          <h2 className="text-5xl font-bold text-white mb-4">Proven Track Record</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="text-center animate-in fade-in scale-in duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl font-bold text-[#C9A86A] mb-2">
                <CountUpNumber end={achievement.value} suffix={achievement.suffix} />
              </div>
              <p className="text-[#F5F5F5]">{achievement.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
