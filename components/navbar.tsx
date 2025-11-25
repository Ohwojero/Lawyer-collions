"use client"

import { Moon, Sun, Menu, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { useTheme } from "./theme-provider"

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen)

  // Close mobile menu if click outside or on Escape key press
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [mobileMenuOpen])

  // Focus first link when menu opens
  useEffect(() => {
    if (mobileMenuOpen && mobileMenuRef.current) {
      const firstLink = mobileMenuRef.current.querySelector("a")
      ;(firstLink as HTMLElement | null)?.focus()
    }
  }, [mobileMenuOpen])

  return (
    <nav
      className="fixed top-0 w-full z-50 bg-white dark:bg-[#0A0A0A] shadow-sm border-b border-[#E5E7EB] dark:border-[#1F2937] animate-in fade-in slide-in-from-top duration-600"
      role="navigation"
      aria-label="Primary Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-[#0A1A2F] dark:text-white tracking-tight">Barr. Osagu Collins</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#0D0D0D] dark:text-[#F5F5F5]">
          <a href="#about" className="hover:text-[#C9A86A] transition">
            About
          </a>
          <a href="#practice" className="hover:text-[#C9A86A] transition">
            Practice Areas
          </a>
          <a href="#testimonials" className="hover:text-[#C9A86A] transition">
            Testimonials
          </a>
          <a href="#contact" className="hover:text-[#C9A86A] transition">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-[#F9FAFB] dark:bg-[#111827] text-[#0A1A2F] dark:text-[#C9A86A] transition-all duration-300 hover:scale-110"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            ref={buttonRef}
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg bg-[#F9FAFB] dark:bg-[#111827] text-[#0A1A2F] dark:text-[#C9A86A] transition-all duration-300 hover:scale-110"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          className="md:hidden bg-white dark:bg-[#0A0A0A] border-t border-[#E5E7EB] dark:border-[#1F2937] shadow-md animate-in slide-in-from-top duration-300"
        >
          <div className="flex flex-col px-4 py-4 space-y-4 text-[#0D0D0D] dark:text-[#F5F5F5]">
            <a
              href="#about"
              className="hover:text-[#C9A86A] transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#practice"
              className="hover:text-[#C9A86A] transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Practice Areas
            </a>
            <a
              href="#testimonials"
              className="hover:text-[#C9A86A] transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="hover:text-[#C9A86A] transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
