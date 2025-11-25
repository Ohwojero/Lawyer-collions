"use client"

import HeroSection from "@/components/hero-section"
import Navbar from "@/components/navbar"
import ValuesSection from "@/components/values-section"
import AboutSection from "@/components/about-section"
import PracticeAreasSection from "@/components/practice-areas-section"
import ImageCarousel from "@/components/image-carousel"
import CommunityLeadershipSection from "@/components/community-leadership-section"
import TestimonialsSection from "@/components/testimonials-section"
import AchievementsSection from "@/components/achievements-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import { useTheme } from "@/components/theme-provider"

export default function Home() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <HeroSection />
      <ValuesSection />
      <ImageCarousel />
      <AboutSection />
      <PracticeAreasSection />
      <CommunityLeadershipSection />
      <TestimonialsSection />
      <AchievementsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
