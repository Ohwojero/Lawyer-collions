"use client"

import { Facebook, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[#0A1A2F] dark:bg-[#0A0A0A] text-white py-12 border-t border-[#C9A86A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="animate-in fade-in duration-700">
            <h3 className="text-xl font-bold text-[#C9A86A] mb-4">Barr. Collins</h3>
            <p className="text-[#F5F5F5]">Dedicated to justice, integrity, and community service.</p>
          </div>

          <div className="animate-in fade-in duration-700" style={{ animationDelay: "50ms" }}>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-[#F5F5F5]">
              <li>
                <a href="#about" className="hover:text-[#C9A86A] transition">
                  About
                </a>
              </li>
              <li>
                <a href="#practice" className="hover:text-[#C9A86A] transition">
                  Practice Areas
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#C9A86A] transition">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C9A86A] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="animate-in fade-in duration-700" style={{ animationDelay: "100ms" }}>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-[#F5F5F5]">
              <li>
                <a href="#practice" className="hover:text-[#C9A86A] transition">
                  Litigation
                </a>
              </li>
              <li>
                <a href="#practice" className="hover:text-[#C9A86A] transition">
                  Corporate Law
                </a>
              </li>
              <li>
                <a href="#practice" className="hover:text-[#C9A86A] transition">
                  Human Rights
                </a>
              </li>
            </ul>
          </div>

          <div className="animate-in fade-in duration-700" style={{ animationDelay: "150ms" }}>
            <h4 className="font-semibold mb-4">Follow</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#C9A86A] transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-[#C9A86A] transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-[#C9A86A] transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C9A86A]/20 pt-8 text-center text-[#F5F5F5]">
          <p>
            &copy; 2025 Barr. Osagu Collins. All rights reserved. |
            <a href="#" className="hover:text-[#C9A86A] transition">
              {" "}
              Privacy Policy
            </a>{" "}
            |
            <a href="#" className="hover:text-[#C9A86A] transition">
              {" "}
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
