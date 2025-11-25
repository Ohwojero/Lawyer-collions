"use client"

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-white dark:bg-[#0A0A0A] flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden relative">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-[#C9A86A]"></div>
        <div className="absolute top-1/4 -right-64 w-96 h-96 bg-[#C9A86A]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -left-64 w-96 h-96 bg-[#0A1A2F]/3 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center space-y-12">
        {/* Premium Badge */}
        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#C9A86A]/8 border border-[#C9A86A]/30 w-fit mx-auto animate-in fade-in duration-700">
          <span className="w-2 h-2 bg-[#C9A86A] rounded-full"></span>
          <span className="text-sm font-medium text-[#0A1A2F] dark:text-[#C9A86A] tracking-wide">
            Serving Justice Since 1999
          </span>
        </div>

        {/* Main Headline - Sophisticated Typography */}
        <div
          className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000"
          style={{ animationDelay: "100ms" }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#0A1A2F] dark:text-white leading-tight tracking-tight">
            Your Case.
            <br />
            <span className="text-[#C9A86A]">Our Commitment.</span>
          </h1>

          <p className="text-lg md:text-xl text-[#0D0D0D]/70 dark:text-[#F5F5F5]/75 max-w-3xl mx-auto leading-relaxed font-light">
            Award-winning legal counsel championing integrity, justice, and community empowerment. Barr. Osagu Collins
            brings 25+ years of principled leadership to complex legal challenges.
          </p>
        </div>

        {/* CTA Buttons - Premium Style */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-in fade-in duration-1000"
          style={{ animationDelay: "300ms" }}
        >
          <button className="group relative px-10 py-4 bg-[#0A1A2F] dark:bg-[#C9A86A] text-white dark:text-[#0A1A2F] font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#0A1A2F]/25 dark:hover:shadow-[#C9A86A]/40 flex items-center justify-center gap-2 text-base md:text-lg">
            <span>Book Consultation</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button className="px-10 py-4 bg-transparent border-2 border-[#0A1A2F] dark:border-[#C9A86A] text-[#0A1A2F] dark:text-[#C9A86A] font-semibold rounded-lg hover:bg-[#0A1A2F]/5 dark:hover:bg-[#C9A86A]/5 transition-all duration-300 text-base md:text-lg">
            Get in Touch
          </button>
        </div>

        {/* Trust Indicators - Elegant Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 mt-12 border-t border-[#E5E7EB] dark:border-[#1F2937] animate-in fade-in duration-1000"
          style={{ animationDelay: "500ms" }}
        >
          <div className="space-y-3 text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#C9A86A]">25+</div>
            <p className="text-sm md:text-base text-[#0D0D0D]/60 dark:text-[#F5F5F5]/60 font-medium">
              Years of Legal Excellence
            </p>
          </div>
          <div className="space-y-3 text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#C9A86A]">500+</div>
            <p className="text-sm md:text-base text-[#0D0D0D]/60 dark:text-[#F5F5F5]/60 font-medium">
              Cases Successfully Resolved
            </p>
          </div>
          <div className="space-y-3 text-center">
            <div className="text-4xl md:text-5xl font-bold text-[#C9A86A]">1000+</div>
            <p className="text-sm md:text-base text-[#0D0D0D]/60 dark:text-[#F5F5F5]/60 font-medium">
              Clients Served with Integrity
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="pt-12 animate-bounce" style={{ animationDelay: "700ms" }}>
          <svg
            className="w-6 h-6 mx-auto text-[#0A1A2F] dark:text-[#C9A86A] opacity-60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
